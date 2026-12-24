export const profile = {
  name: 'Filimon Kifle',
  role: 'Full Stack Developer',
  headline: 'Full Stack Developer · Cloud & DevOps (AWS, Azure) · Digital Systems Rollout',
  location: 'Addis Ababa, Ethiopia',
  availability: 'Open to full stack roles, remote or in Addis Ababa',
  intro:
    'I build web apps end to end with React, Node.js and MongoDB, and deploy them on AWS and Azure. I run FK Labs, where I build products and client sites, and I recently led the technical rollout of a national digital planning platform across government institutions.',
  github: 'https://github.com/filimonkd',
  linkedin: 'https://www.linkedin.com/in/filimonkd',
};

export const skillGroups = [
  {
    title: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend & data',
    items: ['Node.js', 'Express', 'MongoDB / Mongoose', 'PostgreSQL', 'Prisma', 'Socket.IO', 'Python / Django'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'Azure', 'Terraform', 'GitHub Actions', 'Jenkins', 'Docker', 'Linux'],
  },
  {
    title: 'Delivery',
    items: ['System design', 'RBAC & audit logging', 'UAT & regression testing', 'User training', 'WordPress / WooCommerce'],
  },
];

export type Project = {
  name: string;
  summary: string;
  stack: string[];
  code: string;
  live?: string;
  status?: string;
};

export const projects: Project[] = [
  {
    name: 'T-CAMS',
    summary:
      'Workflow and compliance system that digitalizes a TVET college’s ISO 9001 procedures across registrar, library, budget, finance and HR. Every status change goes through guard rules and an audit log.',
    stack: ['Node.js', 'Express', 'MongoDB', 'React', 'Tailwind'],
    code: 'https://github.com/filimonkd/T-CAMS',
    live: 'https://client-alpha-eight-91.vercel.app',
  },
  {
    name: 'RivalRush',
    summary:
      'Telegram Mini App for quick 1-vs-1 games, starting with Crack the Code. Real-time play, Telegram sign-in, rematches and stats.',
    stack: ['TypeScript', 'Express', 'Socket.IO', 'MongoDB', 'React'],
    code: 'https://github.com/filimonkd/rivalrush',
    live: 'https://rivalrush-pink.vercel.app',
  },
  {
    name: 'HowLow',
    summary:
      'Lowest-unique-bid auction platform with a website and a Telegram bot on one backend, a wallet ledger and a background worker.',
    stack: ['TypeScript', 'Express', 'PostgreSQL', 'Redis', 'React'],
    code: 'https://github.com/filimonkd/howlow',
    status: 'In development',
  },
  {
    name: 'FPL Radar',
    summary:
      'Fantasy Premier League mini-league app with live standings, fair weekly winners, rival intel and transfer tools.',
    stack: ['Express', 'Mongoose', 'React', 'MongoDB Atlas'],
    code: 'https://github.com/filimonkd/FPL-Radar',
    live: 'https://fpl-rival-dashboard.onrender.com',
  },
  {
    name: 'Lean Tracker',
    summary: 'Mobile-first calorie and macro tracker with a daily target, meal log and progress charts.',
    stack: ['Next.js', 'TypeScript', 'Prisma'],
    code: 'https://github.com/filimonkd/lean-tracker',
    live: 'https://lean-tracker-green.vercel.app',
  },
  {
    name: 'WaveCheck',
    summary: 'Event registration system, built ready for QR and RFID check-in terminals.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    code: 'https://github.com/filimonkd/WaveCheck',
  },
];

export const earlierWork = [
  {
    name: 'Inventory management system',
    note: 'for General Wingate Polytechnic College',
    stack: 'React, TypeScript, Firebase',
    link: 'https://github.com/filimonkd/inventory-management-system',
  },
  {
    name: 'Sneakers store with a Telegram bot',
    note: 'e-commerce front end',
    stack: 'Vue 3, Tailwind',
    link: 'https://github.com/filimonkd/sneakers-e-commerce-telegram-bot-website',
  },
  {
    name: 'Chapa payments Telegram bot',
    note: 'gift ordering with Chapa checkout',
    stack: 'Node.js',
    link: 'https://github.com/filimonkd/chapa-telegram-bot-payment',
  },
  {
    name: 'Ted Tech Engineering website',
    note: 'client site',
    stack: 'Vue',
    link: 'https://tedtechengplc.netlify.app',
  },
];

export const experience = [
  {
    role: 'Founder & Full Stack Developer',
    org: 'FK Labs',
    period: '2025 – Present',
    points: [
      'Build web apps and e-commerce sites for clients and my own products, from requirements and system design through to deployment.',
    ],
  },
  {
    role: 'DPMES Technical Rollout Expert',
    org: 'National planning platform rollout',
    period: 'Jul 2026 – Dec 2026',
    points: [
      'Ran UAT, integration and regression testing across the platform’s planning, scorecard and dashboard modules, and logged RBAC, workflow and UI issues for the developers.',
      'Led data-readiness work, configured and ran the first pilot ministry, and trained ministry and institutional users.',
      'Wrote the rollout playbook, management workbook and training kit for the next wave of institutions.',
    ],
  },
  {
    role: 'DevOps Cloud Engineer',
    org: 'Nedamco Africa · Part-time, remote',
    period: 'Dec 2023 – Jul 2024',
    points: [
      'Built AWS infrastructure for e-commerce and climate-tech projects: 3-tier VPCs, load balancers, autoscaling and Aurora multi-AZ databases.',
      'Automated provisioning with Terraform and deployments with Jenkins and GitHub Actions; set up CloudWatch monitoring and S3 + CloudFront hosting.',
    ],
  },
  {
    role: 'Instructor, Database Administration and Networking',
    org: 'General Wingate Polytechnic College',
    period: 'Feb 2021 – Jun 2026',
    points: [
      'Taught competency-based database administration and hardware and network servicing to 200+ students a year, and built the lab exercises and assessments.',
    ],
  },
];

export const certifications = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
  { name: 'Microsoft Certified: Azure Fundamentals (AZ-900)', issuer: 'Microsoft' },
];

export const education = {
  degree: 'BSc in Software Engineering',
  school: 'Addis Ababa University',
  period: '2014 – 2019',
};
