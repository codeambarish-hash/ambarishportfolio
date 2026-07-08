import {
  Code2,
  Brain,
  Github,
  Cpu,
  Database,
  Sparkles,
  Cloud,
  Terminal,
  GraduationCap,
  Rocket,
  Building2,
  Target,
  type LucideIcon,
} from 'lucide-react';

export interface Skill {
  name: string;
  level: number;
  icon: LucideIcon;
  color: string;
  gradient: string;
}

export const skills: Skill[] = [
  {
    name: 'Python',
    level: 88,
    icon: Code2,
    color: 'text-emerald-400',
    gradient: 'from-emerald-500/20 to-teal-500/10',
  },
  {
    name: 'AI & Machine Learning',
    level: 78,
    icon: Brain,
    color: 'text-cyan-400',
    gradient: 'from-cyan-500/20 to-sky-500/10',
  },
  {
    name: 'JavaScript',
    level: 82,
    icon: Sparkles,
    color: 'text-amber-400',
    gradient: 'from-amber-500/20 to-yellow-500/10',
  },
  {
    name: 'HTML',
    level: 90,
    icon: Code2,
    color: 'text-orange-400',
    gradient: 'from-orange-500/20 to-red-500/10',
  },
  {
    name: 'CSS',
    level: 85,
    icon: Sparkles,
    color: 'text-teal-400',
    gradient: 'from-teal-500/20 to-cyan-500/10',
  },
  {
    name: 'C Programming',
    level: 80,
    icon: Terminal,
    color: 'text-sky-400',
    gradient: 'from-sky-500/20 to-blue-500/10',
  },
  {
    name: 'Git & GitHub',
    level: 84,
    icon: Github,
    color: 'text-emerald-400',
    gradient: 'from-emerald-500/20 to-green-500/10',
  },
  {
    name: 'Problem Solving',
    level: 86,
    icon: Cpu,
    color: 'text-indigo-400',
    gradient: 'from-indigo-500/20 to-violet-500/10',
  },
];

export interface Project {
  title: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  demo: string;
  accent: string;
}

export const projects: Project[] = [
  {
    title: 'Smart Vendor Management System',
    description:
      'A complete vendor lifecycle platform — onboard, track, and evaluate vendors with automated workflows, real-time dashboards, and a clean admin interface that streamlines procurement end to end.',
    tech: ['Python', 'Web', 'Dashboards', 'Automation'],
    image:
      'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: 'https://github.com/codeambarish',
    demo: '#',
    accent: 'from-emerald-500/30 to-teal-500/10',
  },
  {
    title: 'SARVAM Smart Billing System',
    description:
      'SARVAM is an intelligent billing solution with invoice generation, inventory sync, and automated totals — built for speed and accuracy in retail and service environments.',
    tech: ['Python', 'Billing', 'Inventory', 'Automation'],
    image:
      'https://images.pexels.com/photos/6694543/pexels-photo-6694543.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: 'https://github.com/codeambarish',
    demo: '#',
    accent: 'from-cyan-500/30 to-sky-500/10',
  },
];

export type TimelineStatus = 'completed' | 'in-progress' | 'future' | 'vision';

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: LucideIcon;
  status: TimelineStatus;
  projects?: string[];
  skills?: string[];
  goals?: string[];
}

export const timeline: TimelineItem[] = [
  {
    year: '2025 → 2026',
    title: 'Building the Foundation',
    description:
      'Started my B.E. in Artificial Intelligence & Data Science while strengthening my skills in programming, web development, databases, and AI fundamentals.',
    icon: GraduationCap,
    status: 'completed',
    projects: [
      'Smart Vendor Management System',
      'ARPIT 2.0 – AI Exam Question Paper Analyzer',
      'Personal Portfolio Website',
      'Zisko AI Assistant',
    ],
    skills: [
      'HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS',
      'Node.js', 'Express.js', 'Python', 'Git & GitHub',
      'AI Integration', 'OCR', 'Prompt Engineering',
    ],
  },
  {
    year: '2026 → 2027',
    title: 'Building Intelligent Products',
    description:
      'Currently building advanced AI products and expanding into cloud, DevOps, and production-grade systems.',
    icon: Rocket,
    status: 'in-progress',
    projects: [
      'AI Resume Analyzer',
      'AI Interview Preparation Platform',
      'Smart Campus Assistant',
      'AI Study Companion',
      'Multi-Agent AI System',
      'AI Automation Dashboard',
      'Voice-enabled AI Assistant',
      'SaaS AI Products',
    ],
    skills: [
      'Advanced Machine Learning', 'Generative AI', 'LLM Development',
      'MCP Servers', 'Cloud Computing', 'Docker', 'Kubernetes',
      'System Design', 'Next.js', 'TypeScript',
    ],
  },
  {
    year: '2027 → 2028',
    title: 'Industry Experience',
    description:
      'Stepping into the industry with internships, open source contributions, and production-grade AI applications.',
    icon: Building2,
    status: 'future',
    goals: [
      'Internship in AI/Software Development',
      'Open Source Contributions',
      'Production-grade AI Applications',
      'Scalable Cloud Systems',
      'Team Leadership',
      'Full Stack Architecture',
    ],
  },
  {
    year: '2028 → 2029',
    title: 'Professional Career',
    description:
      'Graduating and launching into a professional career as an AI Engineer and Full Stack Developer, building impactful products at scale.',
    icon: Target,
    status: 'vision',
    goals: [
      'AI Engineer',
      'Full Stack Developer',
      'SaaS Founder',
      'Open Source Contributor',
      'Hackathon Winner',
      'Building impactful AI products used by thousands of users',
    ],
  },
];

export interface Achievement {
  label: string;
  value: number;
  suffix: string;
  icon: LucideIcon;
  gradient: string;
}

export const achievements: Achievement[] = [
  { label: 'Certifications', value: 5, suffix: '+', icon: GraduationCap, gradient: 'from-emerald-500/20 to-teal-500/5' },
  { label: 'Projects Completed', value: 4, suffix: '+', icon: Rocket, gradient: 'from-cyan-500/20 to-sky-500/5' },
  { label: 'GitHub Repositories', value: 5, suffix: '+', icon: Github, gradient: 'from-emerald-500/20 to-green-500/5' },
  { label: 'Technologies Learned', value: 10, suffix: '+', icon: Cpu, gradient: 'from-amber-500/20 to-orange-500/5' },
];

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  icon: LucideIcon;
  gradient: string;
}

export const certificates: Certificate[] = [
  {
    title: 'Python for Everybody',
    issuer: 'Coursera',
    date: '2025',
    icon: Code2,
    gradient: 'from-emerald-500/20 to-teal-500/5',
  },
  {
    title: 'Machine Learning Foundations',
    issuer: 'NPTEL',
    date: '2026',
    icon: Brain,
    gradient: 'from-cyan-500/20 to-sky-500/5',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: '2025',
    icon: Sparkles,
    gradient: 'from-teal-500/20 to-cyan-500/5',
  },
  {
    title: 'AI for Everyone',
    issuer: 'Coursera',
    date: '2026',
    icon: Database,
    gradient: 'from-emerald-500/20 to-green-500/5',
  },
  {
    title: 'GitHub Foundations',
    issuer: 'GitHub',
    date: '2026',
    icon: Github,
    gradient: 'from-emerald-500/20 to-teal-500/5',
  },
  {
    title: 'Data Structures in C',
    issuer: 'NPTEL',
    date: '2025',
    icon: Terminal,
    gradient: 'from-amber-500/20 to-orange-500/5',
  },
];

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Journey', href: '/#journey' },
  { label: 'Certs', href: '/#certificates' },
  { label: 'Contact', href: '/#contact' },
];

export interface SocialLink {
  label: string;
  href: string;
}

export const contact = {
  name: 'Ambarish SJ',
  role: 'AI & Full Stack Developer',
  email: 'ambarish197417@gmail.com',
  mobile: '6369167819',
  mobileDisplay: '+91 63691 67819',
  github: 'https://github.com/codeambarish',
  githubLabel: 'github.com/codeambarish',
  linkedin:
    'https://www.linkedin.com/in/ambarish-sj-3414a2381',
  linkedinLabel: 'in/ambarish-sj',
  resume: '/resume.pdf',
  college: 'PSNA College of Engineering & Technology',
  duration: '2025 — 2029',
};
