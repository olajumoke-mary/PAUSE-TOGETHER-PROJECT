/* =========================================================================
   Pause Together — Learn More
   -------------------------------------------------------------------------
   These are starting points for your own checking, not proof that any
   particular message is right or wrong. Links are external and may change.
   ========================================================================= */

export const RESOURCE_GROUPS = [
  { id: 'literacy', label: 'Media & information literacy' },
  { id: 'factcheck', label: 'Independent fact-checkers' },
  { id: 'health', label: 'Health information' },
  { id: 'official', label: 'Official Nigerian sources' },
  { id: 'tools', label: 'Verification tools' },
  { id: 'news', label: 'Established newsrooms' },
]

export const RESOURCES = {
  /* ---- Literacy ---- */
  'unesco-mil': {
    group: 'literacy',
    name: 'UNESCO — Media & Information Literacy',
    why: 'The international framework this app\'s approach is built on. Free curricula, guides and Media and Information Literacy Week materials for educators and families.',
    url: 'https://www.unesco.org/en/media-information-literacy',
    tag: 'Framework',
  },
  'unesco-handbook': {
    group: 'literacy',
    name: 'UNESCO — Journalism, "Fake News" & Disinformation',
    why: 'A free handbook explaining how verification actually works inside newsrooms. Written for trainers, but very readable.',
    url: 'https://www.unesco.org/en/articles/journalism-fake-news-disinformation-handbook-journalism-education-and-training',
    tag: 'Handbook',
  },
  ifcn: {
    group: 'literacy',
    name: 'International Fact-Checking Network',
    why: 'Maintains the code of principles that signatory fact-checkers commit to. Useful for judging whether a fact-checking organisation is accountable.',
    url: 'https://www.poynter.org/ifcn/',
    tag: 'Standards',
  },

  /* ---- Fact-checkers ---- */
  dubawa: {
    group: 'factcheck',
    name: 'Dubawa',
    why: 'A West African fact-checking project covering claims that circulate widely in Nigeria, including WhatsApp forwards.',
    url: 'https://dubawa.org',
    tag: 'Nigeria',
  },
  africacheck: {
    group: 'factcheck',
    name: 'Africa Check',
    why: 'Independent fact-checking across Africa with a Nigeria desk. Publishes its sources and methods alongside each check.',
    url: 'https://africacheck.org',
    tag: 'Africa',
  },
  factcheckhub: {
    group: 'factcheck',
    name: 'The FactCheckHub',
    why: 'Nigerian fact-checking outlet covering political, health and viral social media claims.',
    url: 'https://factcheckhub.com',
    tag: 'Nigeria',
  },
  fij: {
    group: 'factcheck',
    name: 'Foundation for Investigative Journalism (FIJ)',
    why: 'Nigerian investigative newsroom that regularly documents fraud schemes and recruitment scams in detail.',
    url: 'https://fij.ng',
    tag: 'Nigeria',
  },
  'google-factcheck': {
    group: 'factcheck',
    name: 'Google Fact Check Explorer',
    why: 'Searches published fact-checks from many organisations at once. A fast first look to see whether a claim has already been examined.',
    url: 'https://toolbox.google.com/factcheck/explorer',
    tag: 'Search',
  },

  /* ---- Health ---- */
  who: {
    group: 'health',
    name: 'World Health Organization',
    why: 'International guidance on health conditions and treatments, including plain-language fact sheets.',
    url: 'https://www.who.int',
    tag: 'Global',
  },
  ncdc: {
    group: 'health',
    name: 'Nigeria Centre for Disease Control (NCDC)',
    why: 'The official Nigerian source for outbreak information and public health alerts.',
    url: 'https://ncdc.gov.ng',
    tag: 'Nigeria',
  },
  nafdac: {
    group: 'health',
    name: 'NAFDAC',
    why: 'Regulates food and drugs in Nigeria, and publishes alerts about falsified or unregistered products.',
    url: 'https://www.nafdac.gov.ng',
    tag: 'Nigeria',
  },
  nigeriahealthwatch: {
    group: 'health',
    name: 'Nigeria Health Watch',
    why: 'Nigerian health journalism and analysis, useful for context that sits between a headline and a medical journal.',
    url: 'https://nigeriahealthwatch.com',
    tag: 'Nigeria',
  },

  /* ---- Official ---- */
  cbn: {
    group: 'official',
    name: 'Central Bank of Nigeria',
    why: 'Publishes official banking circulars and consumer notices. Useful when a message claims a bank or currency policy change.',
    url: 'https://www.cbn.gov.ng',
    tag: 'Finance',
  },
  'sec-ng': {
    group: 'official',
    name: 'Securities and Exchange Commission Nigeria',
    why: 'Maintains the register of licensed capital market operators, and publishes warnings about unregistered investment schemes.',
    url: 'https://sec.gov.ng',
    tag: 'Investment',
  },
  efcc: {
    group: 'official',
    name: 'Economic and Financial Crimes Commission',
    why: 'Where financial fraud can be reported, and where public alerts about active schemes are published.',
    url: 'https://www.efcc.gov.ng',
    tag: 'Fraud',
  },
  inec: {
    group: 'official',
    name: 'Independent National Electoral Commission',
    why: 'The only authoritative source for Nigerian election dates, procedures and results announcements.',
    url: 'https://www.inecnigeria.org',
    tag: 'Elections',
  },
  fmoe: {
    group: 'official',
    name: 'Federal Ministry of Education',
    why: 'Where genuine federal education programmes and scholarship announcements are published.',
    url: 'https://education.gov.ng',
    tag: 'Education',
  },
  ncc: {
    group: 'official',
    name: 'Nigerian Communications Commission',
    why: 'Regulates telecoms operators and publishes consumer advisories about SMS and data offers.',
    url: 'https://www.ncc.gov.ng',
    tag: 'Telecoms',
  },
  ngcert: {
    group: 'official',
    name: 'ngCERT — Nigeria Computer Emergency Response Team',
    why: 'Publishes advisories on phishing, malicious links and online fraud campaigns affecting Nigerians.',
    url: 'https://cert.gov.ng',
    tag: 'Cyber',
  },
  nmdpra: {
    group: 'official',
    name: 'Nigerian Midstream & Downstream Petroleum Regulatory Authority',
    why: 'The regulator for downstream petroleum. Relevant whenever a message claims a fuel price or supply change.',
    url: 'https://nmdpra.gov.ng',
    tag: 'Energy',
  },

  /* ---- Tools ---- */
  'reverse-image': {
    group: 'tools',
    name: 'Google Images — reverse image search',
    why: 'Upload or paste an image to see where else it has appeared. Often reveals that a "breaking" photo is years old or from another country.',
    url: 'https://images.google.com',
    tag: 'Images',
  },
  tineye: {
    group: 'tools',
    name: 'TinEye',
    why: 'A second reverse image search with different coverage. Worth trying when the first one finds nothing.',
    url: 'https://tineye.com',
    tag: 'Images',
  },
  invid: {
    group: 'tools',
    name: 'InVID / WeVerify plugin',
    why: 'A free browser toolkit journalists use to break videos into frames, inspect metadata and run reverse searches.',
    url: 'https://www.invid-project.eu/tools-and-services/invid-verification-plugin/',
    tag: 'Video',
  },

  /* ---- News ---- */
  'reuters-fc': {
    group: 'news',
    name: 'Reuters Fact Check',
    why: 'International newsroom fact-checks, useful when a claim originates outside Nigeria.',
    url: 'https://www.reuters.com/fact-check/',
    tag: 'Global',
  },
  'ap-fc': {
    group: 'news',
    name: 'AP Fact Check',
    why: 'Associated Press verification desk, with a published corrections policy.',
    url: 'https://apnews.com/hub/ap-fact-check',
    tag: 'Global',
  },
}

export function getResources(ids = []) {
  return ids.map((id) => ({ id, ...RESOURCES[id] })).filter((r) => r.name)
}

export function resourcesByGroup() {
  return RESOURCE_GROUPS.map((g) => ({
    ...g,
    items: Object.entries(RESOURCES)
      .filter(([, r]) => r.group === g.id)
      .map(([id, r]) => ({ id, ...r })),
  }))
}
