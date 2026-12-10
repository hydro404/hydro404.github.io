import { navigate } from 'astro:transitions/client';

// Page behaviour for the whole site. This module runs once, while the client
// router replaces the page body on every navigation, so setup re-runs per page.
// It runs on astro:after-swap rather than astro:page-load because that event can
// fire after the new page's snapshot, which would flash the un-initialised page.

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initMenu(signal: AbortSignal) {
  const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
  const nav = document.querySelector<HTMLElement>('#site-nav');
  if (!toggle || !nav) return;

  toggle.hidden = false;
  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.dataset.collapsed = String(!open);
    // The open menu covers the page on small screens, so hold the page still behind it.
    document.documentElement.classList.toggle('menu-open', open);
    document.querySelectorAll<HTMLElement>('main, .site-footer, .identity').forEach((region) => { region.inert = open; });
    const label = toggle.querySelector('.menu-label');
    if (label) label.textContent = open ? 'Close' : 'Menu';
  };
  setOpen(false);
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'), { signal });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false), { signal }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  }, { signal });
  window.matchMedia('(min-width: 961px)').addEventListener('change', () => setOpen(false), { signal });
}

// Light, Dark, or Auto (follow the system). The choice is kept in this browser. The
// inline script in SiteLayout.astro applies it; this wires up the switch.
function initTheme(signal: AbortSignal) {
  const control = document.querySelector<HTMLElement>('.theme-switch');
  if (!control) return;
  const buttons = Array.from(control.querySelectorAll<HTMLButtonElement>('button[data-theme-set]'));
  const sync = () => {
    const choice = document.documentElement.dataset.themeChoice ?? 'auto';
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.themeSet === choice));
  };
  control.hidden = false;
  sync();
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const choice = button.dataset.themeSet ?? 'auto';
      const root = document.documentElement;
      const nextTheme = choice === 'auto'
        ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : choice;
      const apply = () => {
        try {
          if (choice === 'auto') localStorage.removeItem('theme');
          else localStorage.setItem('theme', choice);
          (window as Window & { __applyTheme?: () => void }).__applyTheme?.();
        } catch {
          // Storage can be blocked. The choice then lasts until the page is reloaded.
          root.dataset.theme = nextTheme;
          root.dataset.themeChoice = choice;
          document.querySelector('meta[name="theme-color"]')?.setAttribute('content', nextTheme === 'dark' ? '#000000' : '#ffffff');
        }
        sync();
      };
      if (root.dataset.theme === nextTheme || prefersReducedMotion()) {
        apply();
        return;
      }
      if (document.startViewTransition) {
        root.classList.add('is-theme-transition');
        const transition = document.startViewTransition(apply);
        const cleanUp = () => root.classList.remove('is-theme-transition');
        transition.finished.then(cleanUp, cleanUp);
        transition.ready.catch(() => {});
      } else {
        root.classList.add('is-theme-fallback');
        apply();
        window.setTimeout(() => root.classList.remove('is-theme-fallback'), 320);
      }
    }, { signal });
  }
}

// The sidebar highlight rests on the link for the current page. On a route change the
// browser slides it there, because the highlight has its own view-transition-name.
function initNavMarker(signal: AbortSignal) {
  const list = document.querySelector<HTMLElement>('.nav-links');
  if (!list) return;
  const place = () => {
    const current = list.querySelector<HTMLAnchorElement>('a[aria-current="page"]');
    list.style.setProperty('--marker-y', `${current?.offsetTop ?? 0}px`);
    list.style.setProperty('--marker-height', `${current?.offsetHeight ?? 0}px`);
  };
  place();
  list.dataset.spy = '';
  window.addEventListener('resize', place, { signal });
  document.fonts?.ready.then(() => { if (!signal.aborted) place(); });
}

// Projects used to open on the homepage at /#slug. Send those links to the Projects page.
function redirectLegacyProjectLink() {
  const slugs = document.querySelector<HTMLElement>('[data-project-slugs]')?.dataset.projectSlugs?.split(' ') ?? [];
  const slug = location.hash.slice(1);
  if (location.pathname !== '/' || !slug || !slugs.includes(slug)) return false;
  navigate(`/projects/#${slug}`, { history: 'replace' });
  return true;
}

// Moves the photo between its card and the modal. Falls back to an instant change.
// `update` may return a promise, for example to wait for a larger image to load before the
// new snapshot is taken.
function morphPhoto(from: HTMLElement | null, to: HTMLElement | null, update: () => void | Promise<void>) {
  if (!document.startViewTransition || prefersReducedMotion() || !from || !to) {
    void update();
    return;
  }
  const root = document.documentElement;
  let finished = false;
  const cleanUp = () => {
    if (finished) return;
    finished = true;
    from.style.viewTransitionName = '';
    to.style.viewTransitionName = '';
    root.classList.remove('is-modal-transition');
  };
  root.classList.add('is-modal-transition');
  from.style.viewTransitionName = 'project-photo';
  const transition = document.startViewTransition(() => {
    // A newer history event may have superseded this snapshot before it ran.
    if (finished) return;
    from.style.viewTransitionName = '';
    to.style.viewTransitionName = 'project-photo';
    return update();
  });
  transition.finished.then(cleanUp, cleanUp);
  // A hidden tab skips the animation and rejects this promise; the update itself still runs.
  transition.ready.catch(() => {});
  return () => {
    if (finished) return;
    transition.skipTransition();
    cleanUp();
  };
}

// Keep Astro's current location and history index in sync with the browser.
// This lets Back and Forward traverse project fragments without replacing the page.
function initProjectModals(signal: AbortSignal) {
  const dialogs = new Map(
    Array.from(document.querySelectorAll<HTMLDialogElement>('dialog.project-modal')).map((dialog) => [dialog.id, dialog]),
  );
  if (!dialogs.size) return;

  const pagePath = location.pathname;
  const pageSearch = location.search;
  const isCurrentPage = () => location.pathname === pagePath && location.search === pageSearch;
  const linkedDialog = () => dialogs.get(location.hash.slice(1));
  // A project opens from its card, or from a link elsewhere on the page such as an experience entry.
  const slugOf = (opener: HTMLAnchorElement) => opener.dataset.projectOpen ?? opener.dataset.projectLink ?? '';
  const cards = document.querySelectorAll<HTMLAnchorElement>('[data-project-open], [data-project-link]');
  const triggers = new Map(Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-project-open]'), (card) => [card.dataset.projectOpen, card]));
  let selected: HTMLDialogElement | undefined;
  let waitingForBack = false;
  let cancelPhoto: (() => void) | undefined;
  let returnX = 0;
  let returnY = 0;

  const showProject = (next: HTMLDialogElement | undefined, animate = false) => {
    if (selected === next) return;
    const previous = selected;
    // Record the desired state synchronously, even when the DOM change is animated.
    selected = next;
    cancelPhoto?.();
    cancelPhoto = undefined;
    const visible = Array.from(dialogs.values()).find((dialog) => dialog.open);
    if (next && !previous && !visible) {
      returnX = window.scrollX;
      returnY = window.scrollY;
      const root = document.documentElement;
      root.style.setProperty('--scrollbar-width', `${window.innerWidth - root.clientWidth}px`);
    }
    const update = () => {
      if (visible && visible !== next && visible.open) visible.close();
      if (next) {
        if (!next.open) next.showModal();
      } else if (previous) {
        // Native history traversal can clear focus after popstate returns.
        requestAnimationFrame(() => {
          if (signal.aborted || selected || !isCurrentPage()) return;
          triggers.get(previous.id)?.focus({ preventScroll: true });
          window.scrollTo({ left: returnX, top: returnY, behavior: 'instant' });
        });
      }
    };

    const project = next ?? previous;
    if (animate && project && (next ? !visible : visible === previous && previous?.open)) {
      const cardPhoto = triggers.get(project.id)?.querySelector<HTMLElement>('.project-photo') ?? null;
      const modalPhoto = project.querySelector<HTMLElement>('.project-photo');
      cancelPhoto = next ? morphPhoto(cardPhoto, modalPhoto, update) : morphPhoto(modalPhoto, cardPhoto, update);
    } else {
      update();
    }
  };

  const requestClose = (dialog: HTMLDialogElement) => {
    if (selected !== dialog || waitingForBack) return;
    if (history.state?.portfolioProject === dialog.id) {
      // The matching gallery entry is immediately behind a card-opened project.
      // Marking the entry also survives reloads and browser Forward navigation.
      waitingForBack = true;
      history.back();
    } else {
      // A shared link may be the first visit. Close in place and keep the page.
      const url = new URL(location.href);
      url.hash = '';
      history.replaceState(history.state, '', url);
      showProject(undefined, true);
    }
  };

  cards.forEach((card) => {
    card.addEventListener('click', async (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const dialog = dialogs.get(slugOf(card));
      if (!dialog) return;
      event.preventDefault();
      if (selected || waitingForBack) return;
      triggers.set(dialog.id, card);
      const url = new URL(location.href);
      url.hash = dialog.id;
      const galleryScroll = { scrollX, scrollY };
      showProject(dialog, true);
      await navigate(url.href, { state: { portfolioProject: dialog.id } });
      if (!signal.aborted && isCurrentPage() && linkedDialog() === dialog && history.state?.portfolioProject === dialog.id) {
        history.replaceState({ ...history.state, ...galleryScroll }, '');
      }
    }, { signal });
  });

  for (const dialog of dialogs.values()) {
    const closeButton = dialog.querySelector<HTMLButtonElement>('button[data-modal-close]');
    if (closeButton) {
      closeButton.hidden = false;
      closeButton.addEventListener('click', () => requestClose(dialog), { signal });
    }
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) requestClose(dialog);
    }, { signal });
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      requestClose(dialog);
    }, { signal });
  }

  window.addEventListener('popstate', () => {
    waitingForBack = false;
    // Only handle project entries on this document. Astro owns other routes,
    // including a Back navigation from a shared project URL to another page.
    if (!isCurrentPage()) return;
    const target = linkedDialog();
    if (!target && !selected) return;
    showProject(target, true);
  }, { signal });
  signal.addEventListener('abort', () => cancelPhoto?.(), { once: true });
  showProject(linkedDialog());
}

// Content that starts on screen is left alone, because the page transition already
// covers it. Sections below the fold fade in once, the first time they are reached.
// Without JavaScript nothing is ever hidden.
let revealObserver: IntersectionObserver | undefined;

function initReveal() {
  revealObserver?.disconnect();
  revealObserver = undefined;
  if (prefersReducedMotion()) return;

  const targets = Array.from(document.querySelectorAll<HTMLElement>('.section, .site-footer'))
    .filter((element) => element.getBoundingClientRect().top > window.innerHeight);
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target as HTMLElement;
      observer.unobserve(element);
      element.classList.add('is-visible');
      const finish = (event: TransitionEvent) => {
        if (event.target !== element) return; // A child's hover transition bubbling up.
        element.removeEventListener('transitionend', finish);
        element.classList.remove('reveal', 'is-visible');
      };
      element.addEventListener('transitionend', finish);
    }
  }, { rootMargin: '0px 0px -6% 0px' });

  for (const target of targets) {
    target.classList.add('reveal');
    observer.observe(target);
  }
  revealObserver = observer;
}

// Achievement photos open full screen. The photo grows out of its thumbnail, the arrow
// keys and buttons step through every photo on the page, and Close, Escape, or a click
// beside the photo shrinks it back. Without JavaScript each thumbnail links to the file.
function initLightbox(signal: AbortSignal) {
  const viewer = document.querySelector<HTMLDialogElement>('dialog.lightbox');
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-lightbox]'));
  const image = viewer?.querySelector<HTMLImageElement>('.lightbox-image');
  if (!viewer || !image || !links.length) return;
  const caption = viewer.querySelector<HTMLElement>('.lightbox-caption');
  const count = viewer.querySelector<HTMLElement>('.lightbox-count');
  const thumbnail = (index: number) => links[index]?.querySelector<HTMLImageElement>('img') ?? null;
  let current = 0;
  let cancel: (() => void) | undefined;

  // Shows photo `index`, and resolves once it can be drawn (or after a short wait on a slow connection).
  const show = async (index: number) => {
    current = (index + links.length) % links.length;
    const link = links[current];
    image.src = link.href;
    image.alt = thumbnail(current)?.alt ?? '';
    image.width = Number(link.dataset.width) || image.width;
    image.height = Number(link.dataset.height) || image.height;
    if (caption) caption.textContent = link.dataset.caption ?? '';
    if (count) count.textContent = `${current + 1} of ${links.length}`;
    await Promise.race([image.decode().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 700))]);
  };

  const open = (index: number) => {
    cancel?.();
    const root = document.documentElement;
    root.style.setProperty('--scrollbar-width', `${window.innerWidth - root.clientWidth}px`);
    if (!document.startViewTransition || prefersReducedMotion()) {
      void show(index);
      viewer.showModal();
      return;
    }
    cancel = morphPhoto(thumbnail(index), image, async () => {
      await show(index);
      if (!viewer.open) viewer.showModal();
    });
  };

  const close = () => {
    if (!viewer.open) return;
    cancel?.();
    const link = links[current];
    cancel = morphPhoto(image, thumbnail(current), () => {
      viewer.close();
      // The viewer may have moved on to a photo further down the page; return to that one.
      link.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      link.focus({ preventScroll: true });
    });
  };

  links.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(index);
    }, { signal });
  });
  viewer.querySelector('[data-lightbox-close]')?.addEventListener('click', close, { signal });
  viewer.querySelectorAll<HTMLButtonElement>('[data-lightbox-step]').forEach((button) => {
    button.addEventListener('click', () => void show(current + Number(button.dataset.lightboxStep)), { signal });
  });
  viewer.addEventListener('click', (event) => {
    const target = event.target as Element;
    if (target === viewer || target.classList.contains('lightbox-stage')) close();
  }, { signal });
  viewer.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  }, { signal });
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') void show(current + 1);
    else if (event.key === 'ArrowLeft') void show(current - 1);
  }, { signal });
  signal.addEventListener('abort', () => cancel?.(), { once: true });
}

let pageListeners: AbortController | undefined;

function initPage() {
  pageListeners?.abort();
  pageListeners = new AbortController();
  if (redirectLegacyProjectLink()) return;
  initMenu(pageListeners.signal);
  initTheme(pageListeners.signal);
  initNavMarker(pageListeners.signal);
  initProjectModals(pageListeners.signal);
  initLightbox(pageListeners.signal);
  initReveal();
}

document.addEventListener('astro:after-swap', initPage);
initPage();
