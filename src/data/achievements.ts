import type { ImageMetadata } from 'astro';
import camapa from '../assets/achievements/camapa-2025.jpg';
import dlsmhsi from '../assets/achievements/dlsmhsi-2026.jpg';
import eduvote from '../assets/achievements/eduvote-2026.jpg';
import hackForGovStage from '../assets/achievements/hackforgov-2023-stage.jpg';
import hackForGovTeam from '../assets/achievements/hackforgov-2023-team.jpg';
import hydroPin from '../assets/achievements/hydro-pin-2026.jpg';
import hydroPinRegional from '../assets/achievements/hydro-pin-2026-regional.jpg';
import roboZ2025 from '../assets/achievements/robo-z-2025.jpg';
import roboZChampion from '../assets/achievements/robo-z-2026-champion.jpg';
import roboZMentors from '../assets/achievements/robo-z-2026-mentors.jpg';
import robosoccer from '../assets/achievements/robosoccer-2026.jpg';
import smartR from '../assets/achievements/smart-r-2025.jpg';
import summerCup from '../assets/achievements/summer-cup-2026.jpg';

/**
 * My own results, then coaching and competition results. Coached students are not
 * named in the text: give the event, the result, and my own role. My own team results
 * may name my teammates. Newest first in the coaching lists.
 */
export interface AchievementPhoto {
  src: ImageMetadata;
  alt: string;
}

export interface Achievement {
  title: string;
  event: string;
  date: string;
  results: string[];
  role: string;
  summary?: string;
  /** A longer account, one paragraph per item. Used for my own results. */
  story?: string[];
  photos: AchievementPhoto[];
}

/** Results I earned myself, with photos. The cybersecurity result comes first, as the one closest to software work. */
export const own: Achievement[] = [
  {
    title: 'HackForGov 2 Cyber Challenge 2023',
    event: 'Bicol regional qualifying round, organized by DICT and CERT-PH',
    date: 'September 2023',
    results: [
      'Champion, Bicol regional round, as Team Initiatex',
      'Represented Bicol at the national finals in Manila, October 2023',
    ],
    role: 'Competitor, team of four',
    summary: 'HackForGov is a national cybersecurity competition run by DICT and CERT-PH. Teams solve challenges in web security, cryptography, and digital forensics.',
    story: [
      'I competed with Team Initiatex from Bicol University. We won the Bicol regional round against nine other teams and advanced to the national finals in Manila.',
    ],
    photos: [
      { src: hackForGovStage, alt: 'The four members of Team Initiatex on stage holding their plaques under a screen reading HackForGov Champion' },
      { src: hackForGovTeam, alt: 'Team Initiatex taking a selfie with a HackForGov 2 champion plaque, wearing Cyber Challenge 2023 lanyards' },
    ],
  },
  {
    title: 'Robo Z: Philippine Robotics Innovation Cup, Mentors’ Edition',
    event: 'De La Salle Santiago Zobel School, Muntinlupa',
    date: 'October 2026',
    results: ['2nd place, Z-Puck Tri-Bot Hockey 1 kg RC, Mentors’ Edition'],
    role: 'Competitor',
    summary: 'The coaches’ own bracket, played on the same day as the student divisions.',
    photos: [{ src: roboZMentors, alt: 'Three coaches with medals: 2nd place, Z-Puck Tri-Bot Hockey, Mentors’ Edition' }],
  },
];

export const research: Achievement[] = [
  {
    title: 'Hydro-PIN',
    event: 'Mathematics and Computational Science, individual category',
    date: '2026',
    results: [
      '1st place, Regional Science and Technology Fair',
      '1st place, Division Science and Technology Fair',
    ],
    role: 'Adult Sponsor',
    summary: 'A web map that estimates flood depth at any point in Camalig, Albay. Its estimates agreed 79% to 87% with Project NOAH flood-hazard maps.',
    photos: [
      { src: hydroPinRegional, alt: 'The Hydro-PIN student researcher on the first-place podium at the Regional Science and Technology Fair with a medal and trophies, with two people on each side holding certificates' },
      { src: hydroPin, alt: 'Division Science and Technology Fair 2026 announcement: Mathematics and Computational Science, individual, 1st place' },
    ],
  },
  {
    title: 'EduVote',
    event: 'Science Innovation Expo, Division Science and Technology Fair',
    date: '2026',
    results: ['3rd place'],
    role: 'Adult Sponsor',
    summary: 'A voting system that runs school elections without an internet connection.',
    photos: [{ src: eduvote, alt: 'Division Science and Technology Fair 2026 announcement: Science Innovation Expo, 3rd place' }],
  },
  {
    title: 'SMART-R',
    event: 'Mathematics and Computational Science, team category',
    date: '2025',
    results: [
      '1st place and Best Presenter, Division Science and Technology Fair',
      '2nd place, Regional Science and Technology Fair',
    ],
    role: 'Coach and Adult Sponsor',
    summary: 'Finds the shortest safe routes for relief vehicles in flood-prone Camalig, Albay. Built in Python, it combines Dijkstra’s algorithm and vehicle-routing optimization with flood-hazard maps.',
    photos: [{ src: smartR, alt: 'The Mathematics and Computational Science team with their coaches, holding a certificate for 1st place and Best Presenter' }],
  },
  {
    title: 'CAMAPA',
    event: 'Robotics and Intelligent Machines, team category',
    date: '2025',
    results: ['3rd place and Best Presenter, Division Science and Technology Fair'],
    role: 'Coach and Adult Sponsor',
    summary: 'An Arduino-based device that monitors rainfall and flood levels and sends alerts through several channels. Its sensors tested above 95% accuracy.',
    photos: [{ src: camapa, alt: 'The Robotics and Intelligent Machines team with their coaches, holding certificates for 3rd place and Best Presenter' }],
  },
];

export const robotics: Achievement[] = [
  {
    title: 'Robo Z: Philippine Robotics Innovation Cup, Leg 1',
    event: 'De La Salle Santiago Zobel School, Muntinlupa',
    date: 'October 2026',
    results: [
      'Champion, Z-Puck Tri-Bot Hockey 1 kg RC, Upper Division',
      '5th place, Z-Puck Tri-Bot Hockey 1 kg RC, Upper Division',
      '8th place overall for the school, Upper Division',
    ],
    role: 'Coach',
    photos: [
      { src: roboZChampion, alt: 'Three students with gold medals and a certificate: Champion, Z-Puck Tri-Bot Hockey, Upper Division' },
    ],
  },
  {
    title: 'RoboSoccer, Division Science and Technology Fair',
    event: 'Schools Division science fair',
    date: '2026',
    results: ['2nd place'],
    role: 'Coach',
    photos: [{ src: robosoccer, alt: 'Three students holding their RoboSoccer robots and controllers, standing with their two coaches' }],
  },
  {
    title: 'Pilipinas RoboSports Tournament Summer Cup, Luzon Leg',
    event: 'Sorsogon Provincial Gymnasium, Sorsogon City',
    date: 'May 2026',
    results: ['5th place, RoboHockey Advanced (Open), two teams'],
    role: 'Coach',
    photos: [{ src: summerCup, alt: 'A coach and three students on stage holding certificates of recognition at the Summer Cup' }],
  },
  {
    title: 'DLSMHSI RoboSports Tournament',
    event: 'De La Salle Medical and Health Sciences Institute, Dasmariñas, Cavite',
    date: 'January 2026',
    results: ['5th place, RoboHockey Raptor Basic (Open), two teams'],
    role: 'Coach',
    photos: [{ src: dlsmhsi, alt: 'Students and coaches on stage holding 5th place certificates at the DLSMHSI RoboSports Tournament' }],
  },
  {
    title: 'Robo Z: Philippine Robotics Innovation Cup',
    event: 'De La Salle Santiago Zobel School, Muntinlupa',
    date: 'October 2025',
    results: ['8th place, Programmable Line Tracing, senior division'],
    role: 'Coach',
    photos: [{ src: roboZ2025, alt: 'A coach with two students holding medals and 8th place certificates at Robo Z 2025' }],
  },
];

export interface Highlight {
  result: string;
  detail: string;
  date?: string;
  role?: string;
}

/**
 * The homepage lines for my own results in `own` above, in the same order.
 * Academic honors are in portfolio.ts under education.
 */
export const personal: Highlight[] = [
  { date: 'September 2023', result: 'Regional Champion', detail: 'HackForGov 2 Cyber Challenge 2023, the DICT and CERT-PH capture-the-flag competition. Bicol round, with Team Initiatex.' },
  { date: 'October 2026', result: '2nd place, Mentors’ Edition', detail: 'Z-Puck Tri-Bot Hockey at Robo Z: Philippine Robotics Innovation Cup, competing in the coaches’ bracket.' },
];

/** The coaching results shown on the homepage, newest first. */
export const highlights: Highlight[] = [
  { date: 'October 2026', result: 'Champion', detail: 'Z-Puck Tri-Bot Hockey, Upper Division, at Robo Z: Philippine Robotics Innovation Cup.', role: 'Coach' },
  { date: '2026', result: '1st place', detail: 'Hydro-PIN, a web map that estimates flood depth anywhere in Camalig. Regional Science and Technology Fair, after 1st place at the division fair.', role: 'Adult Sponsor' },
  { date: '2026', result: '2nd place', detail: 'RoboSoccer, Division Science and Technology Fair.', role: 'Coach' },
  { date: '2025', result: '1st place and Best Presenter', detail: 'SMART-R, a Python tool that routes relief vehicles around floods. It went on to 2nd place at the regional fair.', role: 'Coach and Adult Sponsor' },
];
