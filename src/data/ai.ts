// The group's AI work. Sources: Runxuan's CV (Dec 2026) and team bios.
export const aiIntro =
  'Machine learning has run through our work from the start: Runxuan’s PhD developed artificial neural network methods for classifying gene expression data. Today we build and apply large AI models to read gene regulation and protein structure, grounded in the accurate transcriptomes our methods produce.';

export const aiProjects: { title: string; text: string; people: string; link?: { label: string; href: string }; featured?: boolean }[] = [
  {
    title: 'GRouNdScale: simulating single-cell data with known networks',
    text: 'A re-engineered, sparse version of the GRouNdGAN generative model that simulates single-cell RNA-seq data under a known gene regulatory network. It stores only the network connections that exist, so it reproduces the original model’s simulation quality in 16% of the training time with 84% lower estimated carbon emissions, and trains on all 16,789 target genes of the PBMC dataset on a single GPU. The simulated data provide ground truth for benchmarking network inference methods.',
    people: 'Milos Micik, Runxuan Zhang and colleagues',
    featured: true,
    link: { label: 'Code on GitHub', href: 'https://github.com/milos7250/GRouNdScale' },
  },
  {
    title: 'Foundation models for gene regulation',
    text: 'Large AI models trained on single-cell and bulk transcriptomes to infer gene regulatory networks in crops.',
    people: 'Milos Micik (PhD, BBSRC DTP 2023–2027)',
  },
  {
    title: 'AI protein structure modelling',
    text: 'Using AI-predicted protein structures to link genes to traits in barley and identify key genes for crop improvement.',
    people: 'William Melhuish (PhD, BBSRC DTP 2026–2030)',
  },
  {
    title: 'AI agents for transcriptomics',
    text: 'Practical AI agents that help biologists run and interpret RNA-seq analyses, taught at our 2026 summer school.',
    people: '',
  },
];

export const aiTalks = [
  { title: 'Can AI learn gene regulation? Accurate transcriptomes, foundation models and scalable simulation of single-cell data', venue: 'University of St Andrews', date: 'Dec 2026' },
  { title: 'From RNA sequencing to AI agents: frontiers and practical approaches in plant transcriptomics (summer school)', venue: 'Nanjing Agricultural University', date: 'Jul 2026' },
  { title: 'Advancing transcript characterization and transcriptional regulatory network modeling with computational tools and AI', venue: 'Nanjing Agricultural University', date: 'Mar 2026' },
  { title: 'Computational innovations for high-resolution transcriptomics and AI-driven molecular discovery', venue: 'Institute of Botany, Chinese Academy of Sciences', date: 'Mar 2026' },
  { title: 'Empowering biological discovery through data science and artificial intelligence', venue: 'Zhejiang University', date: 'Oct 2025' },
  { title: 'Empower biological discovery in plant research using large AI models', venue: 'ICAR 2025, Ghent', date: 'Jun 2025' },
  { title: 'Why and how to use large AI models to infer gene regulation networks for crop improvement', venue: 'International Workshop on Crop Translational Genomics, IPK Gatersleben', date: 'Apr 2025' },
  { title: 'Towards large AI models for gene regulation networks for crop improvement', venue: 'Genomics to Whole Cell Workshop, Sheffield', date: 'Oct 2024' },
];
