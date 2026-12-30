export interface Publication {
  year: string;
  conference: string;
  title: string;
  authors: string;
  paperUrl?: string;
  codeUrl?: string;
  bibtex?: string;
  tldr?: string;
  imageUrl?: string;
  award?: string;
}

export const publicationData: Publication[] = [
  // If you don't want to show publications, just make the array empty.
  {
    year: "2027",
    conference: "CHI",
    title: "Living with AI Glasses: Expanded Access, Emerging Challenges, and Adaptation among Blind and Low-Vision Users",
    authors: "Linh Tran, Susan Chapas, Neta Rogovsky, Ilire Goca, Sooyeon Lee",
    paperUrl: "",
    // codeUrl: "",
    // bibtex: "https://arxiv.org/abs/2409.15476.bib",
    tldr: "Interview study (n=17) on Blind and Low-Vision (BLV) people's daily use of AI Glasses reveals the benefits (hands-free, reduced cognitive load) and multiple challenges, including verification issues and privacy concerns for both users and bystanders.",
    // imageUrl:
    //   "https://images.unsplash.com/photo-1561622539-dffbfc2008fd?q=80&w=2076&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    // award: "🏆 Best Paper Award",
    // if you have an image in public/images, you can use it like this:
    // imageUrl: "/images/publication-image.jpg"
  },
  {
    year: "2025",
    conference: "IEEE Big Data",
    title: "Assessing Historical Structural Oppression Worldwide via Rule-Guided Prompting of Large Language Models",
    authors: "Sreejato Chatterjee, Linh Tran, Quoc Duy Nguyen, Roni Kirson, Drue Hamlin, Harvest Aquino, Hanjia Lyu, Jiebo Luo, Timothy Dye",
    paperUrl: "https://arxiv.org/abs/2509.15216",
    codeUrl: "https://github.com/chattergpt/llm-oppression-benchmark",
    //bibtex: "https://arxiv.org/abs/2409.15476.bib",
    tldr: "Using large language models to create a new way to measure historical oppression across countries by analyzing self-identified ethnicities and generating context-aware, interpretable scores of oppression.",
    // imageUrl:
    //   "https://images.unsplash.com/photo-1561622539-dffbfc2008fd?q=80&w=2076&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    // award: "🏆 Best Paper Award",
    // if you have an image in public/images, you can use it like this:
    // imageUrl: "/images/publication-image.jpg"
  },
  // {
  //   year: "2023",
  //   conference: "ICML",
  //   title: "Robust Causal Discovery Under Distribution Shift",
  //   authors: "Jane Smith, Xue Chen, Sarah Johnson",
  //   paperUrl: "https://arxiv.org/abs/2302.13095",
  //   codeUrl: "https://github.com/jsmith/robust-causal-discovery",
  // },
];
