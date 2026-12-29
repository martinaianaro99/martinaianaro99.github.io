const CONFIG = {
  github: {
    username: 'martinaianaro99',
  },
  base: '/',
  projects: {
  github: {
    display: true,
    header: 'GitHub Projects',
    mode: 'manual',
    automatic: {
      sortBy: 'stars',
      limit: 8,
      exclude: {
        forks: false,
        projects: [],
      },
    },
    manual: {
      projects: [
        'martinaianaro99/rag-agent-eval-lab'
      ],
    },
  },
  external: {
    header: 'My Projects',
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
  resume: { fileUrl: 'https://martinaianaro99.github.io/CV_Martina_Ianaro.pdf' },
  skills: [
  'Python', 'PyTorch', 'GPU', 'Multimodal LLMs', 'Vision-Language Models',
  'RAG', 'LLM-as-a-Judge', 'Model Evaluation', 'Computer Vision',
  'Docker', 'Git',
],
  experiences: [
    {
      company: 'SACMI Imola',
      position: 'Industrial PhD Researcher, Applied AI',
      from: 'January 2023',
      to: 'October 2026',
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
      to: '2026',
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
  publications: [
    {
      title: 'Order Matters: LVLMs as Judges for Temporal Reasoning in Image Sequences',
      conferenceName: 'ACM Multimedia 2026, Brave New Ideas track, pp. 16535-16544',
      journalName: '',
      authors: 'Martina Ianaro, Guilherme Fernandes, Maurizio Gabbrielli, Joao Magalhaes',
      link: 'https://scholar.google.com/citations?view_op=view_citation&hl=it&user=gj268vYAAAAJ&authuser=1&citation_for_view=gj268vYAAAAJ:d1gkVwhDpl0C',
      description: `As generative multimedia evolves from static image synthesis to complex, interleaved visual narratives, a foundational bottleneck has emerged: the judgment crisis. While human perception naturally synthesizes the temporal and logical flow of a story, automated evaluation systems remain largely "blind" to sequential continuity, often failing to distinguish between a coherent narrative and a semantically shuffled or contradictory sequence. This work identifies a critical structural gap in current multimodal evaluation paradigms, arguing that the reliance on Large Vision-Language Models (LVLMs) as judges is fundamentally limited by architectural biases. Our analysis reveals a profound performance dichotomy: while models may appear competent in isolated pointwise scoring, they suffer a catastrophic collapse when required to perform pairwise discrimination of temporal order. We demonstrate that this is not merely a data-scarcity issue but a structural one. Through a series of diagnostic probes, we uncover systematic positional asymmetries, specifically primacy and recency effects, where a model's judgment of a story is significantly influenced by the placement of a frame, often more than by its semantic consistency. These biases, potentially rooted in causal masking and rotary embeddings, suggest that current transformer-based judges are inherently ill-equipped for long-form visual reasoning. By exposing these "blind spots," we challenge the multimedia community to move beyond snapshot-centric metrics and instead pioneer Temporally-Aware Evaluation paradigms that treat visual sequences as unified logical structures rather than unordered collections of frames.`,
    },
    {
      title: 'DECODE: Overcoming the Perception Bottleneck in Small Vision-Language Models for Computer Science Education',
      conferenceName: 'International Conference on Computational Science and Its Applications (ICCSA 2026)',
      journalName: '',
      authors: 'Martina Ianaro, Maurizio Gabbrielli',
      link: 'https://scholar.google.com/citations?view_op=view_citation&hl=it&user=gj268vYAAAAJ&authuser=1&citation_for_view=gj268vYAAAAJ:qjMakFHDy7sC',
      description: `Recent advances in Downscaling Intelligence have enabled the deployment of Small Vision-Language Models (SVLMs) in resource-constrained educational settings. However, the use of small-scale SVLMs presents a significant challenge when applied in technical contexts where complex visual data plays a central role as a knowledge base. Although multimodal models appear to offer advantages due to their use of a dual representation of data, they have limitations stemming from their tendency to focus on a single modality, the textual one, thereby neglecting the visual data. This occurs in a catastrophic manner in downscaled models. This perceptual bottleneck is central to our work, which aims to utilise SVLMs in the context of computer science education (CSEd) based on formal diagrams, pseudocode snippets and pointer representations. We propose DECODE, a training-free implementation of the Extract+Think protocol that decouples the perceptual foundation from logical inference. Visual feature extraction offers an effective alternative to overcoming the perceptual bottleneck by seeking to improve SVLM models with the aim of matching the performance of large-scale multimodal models. These findings demonstrate that the failure of SVLMs in CSEd is primarily a perceptual limitation rather than a cognitive one, and that structured visual extraction represents a viable approach to making automated educational support accessible even in resource-constrained settings.`,
    },
  ],
  blog: { source: 'dev', username: '', limit: 0 },
  googleAnalytics: { id: '' },
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'emerald',
    disableSwitch: false,
    respectPrefersColorScheme: false,
    displayAvatarRing: true,
   themes: ['light', 'dark', 'nord', 'cupcake', 'bumblebee', 'emerald', 'corporate', 'synthwave', 'retro', 'cyberpunk'],
},
  footer: '',
  enablePWA: false,
};

export default CONFIG;
