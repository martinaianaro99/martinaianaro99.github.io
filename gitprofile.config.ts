
const CONFIG = {
  github: {
    username: 'martinaianaro99',
  },
  base: '/',
  projects: {
    github: {
      display: true,
      header: 'GitHub Projects',
      mode: 'automatic',
      automatic: {
        sortBy: 'stars',
        limit: 6,
        exclude: { forks: true, projects: [] },
      },
      manual: { projects: [] },
    },
    external: {
      header: 'Research and Projects',
      projects: [],
    },
  },
  seo: {
    title: 'Martina Ianaro',
    description: 'PhD Candidate in Multimodal AI & RAG, University of Bologna',
    imageURL: '',
  },
  social: {
    linkedin: 'martina-ianaro-81578a291',
    x: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: '',
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '',
    discord: '',
    telegram: '',
    website: '',
    phone: '',
    email: '',
  },
  resume: { fileUrl: '' },
  skills: [
    'Python', 'PyTorch', 'LLMs', 'Vision-Language Models', 'RAG',
    'LLM-as-a-judge', 'Docker', 'Git', 'Java', 'C', 'OCaml',
  ],
  experiences: [
    {
      company: 'SACMI Imola',
      position: 'Industrial PhD Researcher, Applied AI',
      from: 'January 2023',
      to: 'Present',
      companyLink: '',
    },
    {
      company: 'Pioneer Centre for AI, University of Copenhagen',
      position: 'Visiting Researcher',
      from: 'July 2026',
      to: 'September 2026',
      companyLink: '',
    },
    {
      company: 'NOVA LINCS, NOVA University Lisbon',
      position: 'Visiting Researcher',
      from: 'June 2025',
      to: 'December 2025',
      companyLink: '',
    },
    {
      company: 'University of Bologna',
      position: 'Tutor, Algorithms and Data Structures',
      from: '2024',
      to: '2026',
      companyLink: '',
    },
  ],
  certifications: [],
  educations: [
    {
      institution: 'University of Bologna',
      degree: 'PhD, Computer Science and Engineering',
      from: '2023',
      to: '2027 (expected)',
    },
    {
      institution: 'University of Bologna',
      degree: 'MSc in Artificial Intelligence (LM-18), 106/110',
      from: '2020',
      to: '2023',
    },
    {
      institution: 'University of Bologna',
      degree: 'BSc in Computer Science for Management (L-31), 110/110 cum laude',
      from: '2017',
      to: '2020',
    },
  ],
  // Se non hai ancora il link della pubblicazione, lascia l'array vuoto: publications: []
  publications: [
    {
      title: 'Order Matters: LVLMs as Judges for Temporal Reasoning in Image Sequences',
      conferenceName: 'ACM Multimedia 2026 (Brave New Ideas)',
      journalName: '',
      authors: 'Martina Ianaro, Maurizio Gabbrielli, Joao Magalhaes',
      link: 'https://example.com',
      description: '',
    },
  ],
  blog: { source: 'dev', username: '', limit: 0 },
  googleAnalytics: { id: '' },
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'light',
    disableSwitch: false,
    respectPrefersColorScheme: false,
    displayAvatarRing: true,
    themes: ['light', 'dark', 'nord'],
  },
  footer: '',
  enablePWA: false,
};

export default CONFIG;
