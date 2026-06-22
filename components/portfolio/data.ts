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

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: LucideIcon;
  highlight?: boolean;
}

export const timeline: TimelineItem[] = [
  {
    year: '2025',
    title: 'Joined PSNA College of Engineering & Technology',
    description:
      'Began my B.E. journey at PSNA College of Engineering and Technology — laying the foundation in computer science, programming fundamentals, and engineering principles.',
    icon: GraduationCap,
  },
  {
    year: '2025',
    title: 'Started Programming',
    description:
      'Wrote my first lines of C and Python at PSNA — discovering the joy of building logic, structuring data, and solving real problems with code.',
    icon: Terminal,
  },
  {
    year: '2026',
    title: 'Learning Web Development',
    description:
      'Dived into HTML, CSS, and JavaScript, building responsive interfaces and understanding how the modern web works end-to-end.',
    icon: Code2,
  },
  {
    year: '2027',
    title: 'Exploring AI & Machine Learning',
    description:
      'Began studying Artificial Intelligence and Machine Learning — from data and models to building intelligent, predictive systems.',
    icon: Brain,
  },
  {
    year: '2028',
    title: 'Building Real-World Projects',
    description:
      'Shipped complete projects like the Smart Vendor Management System and SARVAM Smart Billing System, applying clean architecture and modern dev workflows.',
    icon: Rocket,
  },
  {
    year: '2029',
    title: 'Graduation & Future: AI Engineer & Full Stack Developer',
    description:
      'Completing my degree at PSNA. Aspiring to become a full-fledged AI Engineer and Full Stack Developer, building intelligent products at scale.',
    icon: Target,
    highlight: true,
  },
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
    'https://www.linkedin.com/in/ambarish-sj-3414a2381?utm',
  college: 'PSNA College of Engineering & Technology',
  duration: '2025 — 2029',
};
