import type { Project } from './types';
const DATA = [
  {
    slug: 'orascom-telecom', title: 'Orascom Telecom', category: 'Telecom', year: '1997',
    location: 'Egypt, Algeria, Iraq, Bangladesh, North Korea', role: 'Founder, Chairman and CEO', area: 'Part of the world’s 6th largest mobile group (2011)',
    summary: 'Founded in 1997 and grown into a regional mobile operator by entering markets that competitors judged too poor or too difficult.',
    description: 'Orascom Telecom Holding was established in 1997, after the family group split into separate operating companies in the late 1990s. Naguib Sawiris led the telecom business.\n\nUnder his leadership it grew quickly in markets such as Iraq, Bangladesh and North Korea, which competitors saw as too poor or underdeveloped. In the early 2000s it bought a majority share in Algeria’s mobile operator Djezzy, which became its most profitable subsidiary.\n\nIn 2011 the group merged with VimpelCom, creating what was then the world’s sixth largest mobile telecommunications provider.',
    palette: ['#ff4b1f', '#7a1fa2', '#f3d9c4', '#1b1b1b'], sortOrder: 1,
  },
  {
    slug: 'weather-investments', title: 'Weather Investments', category: 'Telecom', year: '2005',
    location: 'Italy', role: 'Founder and Chairman', area: '$15B leveraged buyout of Wind',
    summary: 'A holding company formed in 2005 that led a record leveraged buyout of Italy’s Wind Telecomunicazioni.',
    description: 'Naguib Sawiris formed Weather Investments in 2005, funded partly with his stake in Orascom Telecom. It led a record $15 billion leveraged buyout of Italy’s Wind Telecomunicazioni.\n\nHe chaired Wind Telecom until May 2011, when it merged with VimpelCom.\n\nOver 2011 and 2012 he raised more than $4 billion by selling his stake in VimpelCom.',
    palette: ['#1ec8a5', '#0b5d8a', '#e8f542', '#102027'], sortOrder: 2,
  },
  {
    slug: 'la-mancha', title: 'La Mancha', category: 'Gold and mining', year: '2012',
    location: 'West Africa, Australia, Ghana', role: 'Chairman', area: '$1.4B gold fund (2021)',
    summary: 'A gold investment vehicle he acquired in 2012 and built into one of the sector’s largest backers.',
    description: 'Sawiris acquired La Mancha in 2012, for roughly $500 million, to invest in gold assets. Its first investment was in Australia’s Evolution Mining.\n\nIn 2015 it took a 30% stake in Endeavour Mining by contributing its stake in the Ity mine in Côte d’Ivoire. In 2018 he described himself as one of the largest gold-mining investors in the world.\n\nIn 2021 La Mancha moved its holdings into a $1.4 billion gold-focused fund that he chairs. In January 2026 it sold part of its Endeavour holding, keeping more than 10% and a board seat.',
    palette: ['#f5b700', '#8a3b12', '#fff0c2', '#1a1206'], sortOrder: 3,
  },
  {
    slug: 'euronews', title: 'Euronews', category: 'Media', year: '2015',
    location: 'Lyon, France', role: 'Majority shareholder', area: '53% controlling stake in 2015',
    summary: 'The pan-European news channel, where he took control in 2015 and stayed the main shareholder until a sale began in 2021.',
    description: 'In February 2015 Euronews’s board approved a bid from Media Globe Networks, owned by Sawiris, for a 53% controlling stake. He pledged not to interfere with the channel’s coverage.\n\nHis holding later rose to 88%, after NBCUniversal sold its 25% share to his company.\n\nIn December 2021 he began the process of selling his stake to Alpac Capital.',
    palette: ['#2a5bd7', '#f4c20d', '#f2f2f2', '#0c1b4d'], sortOrder: 4,
  },
  {
    slug: 'ora-developers', title: 'ORA Developers', category: 'Real estate', year: '2016',
    location: 'Egypt, Greece, Cyprus, Grenada, Pakistan, UAE', role: 'Founder, Chairman and CEO', area: '6 markets',
    summary: 'An international developer of large mixed-use communities and hospitality, founded in 2016.',
    description: 'ORA Developers was established in 2016 to look for opportunities in under-developed locations and turn them into lifestyle destinations.\n\nIts portfolio includes ZED, Solana, Pyramid Hills and Silversands in Egypt, Ayia Napa Marina in Cyprus, Eighteen in Pakistan, and hotels in Greece and Grenada.\n\nSawiris is closely involved in design: for Silversands in Grenada he is reported to have chosen the artwork himself.',
    palette: ['#e8e0d2', '#d9381e', '#2b2b2b', '#a99f8a'], sortOrder: 5,
  },
  {
    slug: 'zed', title: 'ZED', category: 'Real estate', year: 'Ongoing',
    location: 'El Sheikh Zayed and New Cairo, Egypt', role: 'Developer', area: 'About $3B (West) and $4B (East) in 2021 estimates',
    summary: 'Two large mixed-use communities in Greater Cairo: ZED West in El Sheikh Zayed and ZED East in New Cairo.',
    description: 'ZED in El Sheikh Zayed is built around ZED Park, with gardens, sports and recreation.\n\nZED East, in New Cairo, adds residential, office and commercial space.\n\nIn 2021 Sawiris valued Zed West at about $3 billion and the inventory of Zed East at about $4 billion, with first phases expected in 2023 and 2024.',
    palette: ['#0f9d58', '#f7f3e3', '#ff7a00', '#082d1a'], sortOrder: 6,
  },
  {
    slug: 'silversands', title: 'Silversands', category: 'Hospitality', year: 'Ongoing',
    location: 'North Coast Egypt, Grenada, Mykonos', role: 'Developer', area: 'About $3B project value in Egypt (2021)',
    summary: 'Beachfront destinations on Egypt’s North Coast, in Grenada and on Mykonos.',
    description: 'Silversands North Coast is at Sidi Heneish and is positioned as a year-round destination.\n\nORA Hospitality runs 4 and 5-star hotels in Greece and Grenada, including Yi Hotel and Silversands Mykonos.\n\nSawiris put the value of the Egyptian project at about $3 billion in 2021.',
    palette: ['#f28ab2', '#5b2a86', '#ffe9f1', '#1d0f2b'], sortOrder: 7,
  },
  {
    slug: 'ora-uae', title: 'ORA UAE', category: 'Real estate', year: '2023',
    location: 'Ghantoot, UAE', role: 'Chairman, ORA Developers', area: '9.6M sqm land, AED 30B investment',
    summary: 'A development on the coast between Dubai and Abu Dhabi, expanded again in April 2026.',
    description: 'ORA entered the UAE market in 2023.\n\nIn April 2026 it bought another 4.8 million sqm in Ghantoot from Modon Holding, doubling its UAE land bank to 9.6 million sqm.\n\nTotal project investment is expected to reach AED 30 billion.',
    palette: ['#1f3a2b', '#f26b1d', '#d7e3d0', '#0d1a12'], sortOrder: 8,
  },
];

export const PLACEHOLDER_PROJECTS: Project[] = DATA.map((p, i) => ({
  id: String(i + 1),
  coverUrl: null,
  gallery: [],
  ...p,
}));
