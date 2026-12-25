// Certificates shown in the gallery under Qualification. Newest first (sorted below).
// To add one: drop `<slug>.webp` (about 1600px wide) and `<slug>-thumb.webp` (about 720px wide)
// into public/images/certificates/ and add an entry here. `date` is for display, `sort` is ISO.
// `kind` is one of: Award, Competition, Conference, Volunteer, Workshop.
const items = [
  {
    slug: "it-job-quiz-2026",
    title: "IT Job Quiz — 3rd Position",
    issuer: "BAUET ICT Club",
    date: "25 Aug 2026",
    sort: "2026-08-25",
    kind: "Award",
  },
  {
    slug: "spicscon-volunteer-2026",
    title: "Volunteer, IEEE SPICSCON 2026",
    issuer: "5th IEEE International Conference on Signal Processing, Information, Communication and Systems, BAUET",
    date: "13–14 Aug 2026",
    sort: "2026-08-14",
    kind: "Volunteer",
  },
  {
    slug: "procon-2026",
    title: "Project Competition, ProCon-2026",
    issuer: "International Professional Activities Congress, with IEEE SPICSCON 2026",
    date: "13–14 Aug 2026",
    sort: "2026-08-13",
    kind: "Competition",
    portrait: true,
  },
  {
    slug: "robo-rush-2026",
    title: "Robo Rush 2026",
    issuer: "BAUET ICT Club",
    date: "4 May 2026",
    sort: "2026-05-04",
    kind: "Competition",
  },
  {
    slug: "hult-prize-2026",
    title: "Hult Prize OnCampus — Participant",
    issuer: "Hult Prize Foundation, BAUET",
    date: "22 Feb 2026",
    sort: "2026-02-22",
    kind: "Competition",
  },
  {
    slug: "tech-fair-programming-2025",
    title: "BAUET Tech Fair 2K25 — Programming Contest",
    issuer: "BAUET Computer Society",
    date: "3 Nov 2025",
    sort: "2025-11-03",
    kind: "Competition",
  },
  {
    slug: "tech-fair-quiz-2025",
    title: "BAUET Tech Fair 2K25 — Quiz Contest",
    issuer: "BAUET Career Club",
    date: "3 Nov 2025",
    sort: "2025-11-02",
    kind: "Competition",
  },
  {
    slug: "icpc-dhaka-2024",
    title: "ICPC Asia Dhaka Regional 2024",
    issuer: "ICPC Foundation, hosted at Daffodil International University",
    date: "7 Dec 2024",
    sort: "2024-12-07",
    kind: "Competition",
  },
  {
    slug: "mind-storm-2024",
    title: "Mind Storm 5.0 — Programming Contest",
    issuer: "BAUET Computer Society",
    date: "2 Mar 2024",
    sort: "2024-03-02",
    kind: "Competition",
  },
  {
    slug: "raspberry-pi-workshop-2023",
    title: "Microcontroller and Raspberry Pi Programming with Interfacing",
    issuer: "Dept. of ICE and BAUET ICT Club",
    date: "21 Aug 2023",
    sort: "2023-08-21",
    kind: "Workshop",
  },
];

export const certificates = items
  .map((c) => ({ ...c, image: `/images/certificates/${c.slug}.webp`, thumb: `/images/certificates/${c.slug}-thumb.webp` }))
  .sort((a, b) => b.sort.localeCompare(a.sort));

export const certificateKinds = [...new Set(certificates.map((c) => c.kind))];
