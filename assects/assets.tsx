import profileppic from '@/assects/profilepic.jpg'
import nurlogo from '@/assects/nurnobylogo.png'
import { FaRegHandshake } from "react-icons/fa";
import { MdSchool } from "react-icons/md";
import { AiOutlineDotNet, AiOutlineProject } from "react-icons/ai";
import vs from '@/assects/vs.svg.webp'
import figma from '@/assects/figma.png'
import firebase from '@/assects/firebase.png'
import github from '@/assects/github.png'
import ms from '@/assects/ms sql.jpg'
import mongodb from '@/assects/mongodb.jpg'
import postgresql from '@/assects/postgresql.svg.png'
import { IoLogoGithub } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import node from '@/assects/node.png'
import ts from '@/assects/ts.png'
import js from '@/assects/js.webp'
import express from '@/assects/express.webp'
import prisma from '@/assects/prisma.png'
import jwt from '@/assects/jwt.webp'
import react from '@/assects/react.png'
import next from '@/assects/next.png'
import html from '@/assects/html.png'
import bootstrap from '@/assects/bootstrap.png'
import tailwind from '@/assects/tailwind.png'
import css from '@/assects/css.webp'
import net from '@/assects/net.webp'
import git from '@/assects/git.webp'
import vercel from '@/assects/vercel.png'
import netlify from '@/assects/netlify.webp'
import mui from '@/assects/mui.png'
import { DiMsqlServer } from "react-icons/di";
import actorsequity from '@/assects/actorsequity-full-page.png'
import cartboat from '@/assects/cartboat-full-page.png'
import laconsoritum from '@/assects/laconsoritum.png'

import { FaNodeJs, FaReact, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub } from "react-icons/fa";
import {
  SiExpress,
  SiJavascript,
  SiTypescript,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiMui,
  SiJsonwebtokens,
  SiVercel,
  SiNetlify
} from "react-icons/si";
import { IoLogoFirebase } from 'react-icons/io5';

export const skills = [
  { title: "Node.js", icon: FaNodeJs, image: node },
  { title: "Express.js", icon: SiExpress, image: express },
  { title: "React.js", icon: FaReact, image: react },
  { title: "Next.js", icon: SiNextdotjs, image: next },
  { title: "JavaScript", icon: SiJavascript, image: js },
  { title: "TypeScript", icon: SiTypescript, image: ts },
  { title: "MongoDB", icon: SiMongodb, image: mongodb },
  { title: "PostgreSQL", icon: SiPostgresql, image: postgresql },
  { title: "MS SQL", icon: DiMsqlServer, image: ms },
  { title: "Prisma", icon: SiPrisma, image: prisma },
  { title: "HTML5", icon: FaHtml5, image: html },
  { title: "CSS3", icon: FaCss3Alt, image: css },
  { title: "Tailwind CSS", icon: SiTailwindcss, image: tailwind },
  { title: "Bootstrap", icon: SiBootstrap, image: bootstrap },
  { title: "Material UI", icon: SiMui, image: mui },
  { title: "Git", icon: FaGitAlt, image: git },
  { title: ".net", icon: AiOutlineDotNet, image: net },
  { title: "jwt", icon: SiJsonwebtokens, image: jwt },
  { title: "GitHub", icon: FaGithub, image: github },
  { title: "vercel", icon: SiVercel, image: vercel },
  { title: "netlify", icon: SiNetlify, image: netlify },
  { title: "firebase", icon: IoLogoFirebase, image: firebase },
];

const asstects = {
  profileppic,
  nurlogo,
}
export const emailAccount = 'nurnoby323@gmail.com'

export const socialAccount = [
  { name: 'Github', link: 'https://github.com/nurnoby2588', icon: <IoLogoGithub /> },
  { name: 'Linkedin', link: "https://www.linkedin.com/in/nurnoby-rahman/", icon: <FaLinkedin /> },
  { name: 'Facebook', link: "https://www.facebook.com/NurNoby2588", icon: <FaFacebook /> },
]
export default asstects

export type Project = {
  id: string;
  number: string;
  title: string;
  label: string;
  company: string;
  status?: string;
  summary: string;
  pointsTitle: string;
  points: string[];
  tech: string[];
  liveUrl?: string;
  image?: any;
};

export const workData: Project[] = [
  {
    id: "actors-equity",
    number: "01",
    title: "Actors' Equity Bangladesh",
    label: "Professional Work",
    company: "Icicle Corporation",
    summary:
      "A digital membership management platform built to streamline organizational operations, automate membership workflows, and improve member services for a real-world organization.",
    pointsTitle: "My Contributions",
    points: [
      "Built membership approval workflows with referral validation.",
      "Implemented appointment scheduling and management functionality.",
      "Developed a helpdesk ticketing system for member inquiries and support.",
      "Delivered yearly membership payment management and verification flows.",
      "Implemented notifications and role-based member management.",
      "Contributed to event management and member-facing features.",
    ],
    tech: ["Next.js", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "https://actorsequitybd.com/",
    image: actorsequity,
  },
  {
    id: "cartboat",
    number: "02",
    title: "CartBoat",
    label: "Professional Work",
    company: "Icicle Corporation",
    status: "In Development",
    summary:
      "A multi-vendor e-commerce marketplace for Bangladesh, connecting customers with multiple vendors through a centralized shopping platform.",
    pointsTitle: "Key Features",
    points: [
      "Centralized product catalog with categories, brands, and variants.",
      "Multi-vendor shops with individual storefronts.",
      "Vendor POS, account management, and courier booking.",
      "Product discovery with category, brand, price, and color filters.",
      "Flash deals, new arrivals, and pre-owned product sections.",
      "Checkout integration with SSLCommerz and Cash on Delivery.",
    ],
    tech: ["Next.js", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "https://cartboat.com/",
    image: cartboat,
  },
  {
    id: "multi-tenant-saas",
    number: "03",
    title: "Multi-Tenant SaaS Backend",
    label: "Professional Work",
    company: "Icicle Corporation",
    summary:
      "A centralized SaaS backend platform designed to manage multiple companies and their domains through a shared backend infrastructure.",
    pointsTitle: "Key Capabilities",
    points: [
      "Centralized management of multiple companies from one platform.",
      "Multi-domain management for individual companies.",
      "Domain-based company identification and routing.",
      "Shared backend infrastructure supporting multiple organizations.",
      "A scalable foundation for managing multiple business environments.",
    ],
    tech: ["Node.js", "Express.js", "MongoDB", "REST API"],
  },
  {
    id: "la-consortium",
    number: "04",
    title: "La Consortium",
    label: "Independent Project",
    company: "Corporate Website",
    summary:
      "A corporate website for an engineering, construction, and business solutions company, presenting its services and capabilities through a modern web experience.",
    pointsTitle: "Key Highlights",
    points: [
      "Modern corporate website with a clean, professional presence.",
      "Clear presentation of company services and business offerings.",
      "Responsive frontend implementation across devices.",
      "Structured layout for showcasing projects and capabilities.",
    ],
    tech: ["Next.js", "React", "Responsive UI"],
    liveUrl: "https://laconsortium.vercel.app/",
    image: laconsoritum,
  },
];

export const educationInfo = [
  {
    degree: "Bachelor of Science (BSc)",
    field: "Computer Science & Engineering",
    institution: "Daffodil International University",
    location: "Savar, Dhaka",
    period: "2019 - 2023",
    result: "CGPA 3.20 / 4.00",
    highlights: [
      "Built a strong foundation in software engineering, data structures, and databases.",
      "Focused on web development and practical project-based learning.",
    ],
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    field: "Science",
    institution: "Government Maulana Mohammad Ali College",
    location: "Tangail",
    period: "2016 - 2018",
    result: "GPA 3.33 / 5.00",
    highlights: [
      "Science background with emphasis on mathematics and analytical thinking.",
    ],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    field: "Science",
    institution: "Shaheen School & College",
    location: "Tangail",
    period: "2014 - 2016",
    result: "GPA 4.94 / 5.00",
    highlights: [
      "Achieved strong academic results with a science concentration.",
    ],
  },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  stack: string[];
  responsibilities: string[];
  achievements: string[];
};

export const experienceInfo: Experience[] = [
  {
    role: "Software Engineer",
    company: "Icicle Corporation",
    location: "Dhaka, Bangladesh",
    period: "Jan 2025 - Present",
    type: "Full-time",
    summary:
      "Building and maintaining production web applications with a backend-first mindset, focusing on reliable APIs, clean data models, and smooth product workflows.",
    stack: ["Node.js", "Express.js", "Next.js", "MongoDB", "TypeScript"],
    responsibilities: [
      "Develop and maintain web applications using Node.js, Express.js, Next.js, and MongoDB.",
      "Design RESTful APIs and database schemas that support real product workflows.",
      "Build workflow-driven features such as membership approvals, scheduling, and helpdesk ticketing.",
      "Collaborate with the team to deliver secure, maintainable, and user-focused features.",
    ],
    achievements: [
      "Delivered core modules for the Actors' Equity Bangladesh membership platform.",
      "Contributed to CartBoat, a multi-vendor e-commerce marketplace, and a multi-tenant SaaS backend.",
      "Improved operational workflows through role-based management and payment verification flows.",
    ],
  },
  {
    role: "Backend Developer",
    company: "Bulipe Tech",
    location: "Dhaka, Bangladesh",
    period: "Jun 2024 - Dec 2024",
    type: "Full-time",
    summary:
      "Enhanced the backend of Neelas, a social media platform, with a focus on performance, secure access, and dependable integrations.",
    stack: ["Node.js", "Express.js", "MongoDB", "Redis", "Next.js"],
    responsibilities: [
      "Enhanced backend services for Neelas using Node.js, Express.js, Mongoose, and MongoDB.",
      "Built secure authentication and optimized REST APIs for core product features.",
      "Integrated internal and external APIs into Next.js applications.",
      "Managed CMS data structures and introduced new backend features.",
    ],
    achievements: [
      "Reduced API response time by 25% through query optimization and Redis caching.",
      "Improved application efficiency by 20%, decreasing overall processing time.",
      "Strengthened backend reliability and user interaction speed.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Bangladesh Electronic Medical Record (BDEMR)",
    location: "Dhaka, Bangladesh",
    period: "Dec 2021 - Jan 2023",
    type: "Full-time",
    summary:
      "Helped ship a secure MERN-based hospital management ERP used in day-to-day healthcare operations.",
    stack: ["Next.js", "Material UI", "Node.js", "Express.js", "MongoDB"],
    responsibilities: [
      "Developed reporting, invoicing, and patient management modules across the stack.",
      "Implemented secure authentication, dashboards, and API integrations.",
      "Improved system performance and scalability to support multi-user operations.",
      "Collaborated with designers and stakeholders to deliver features on schedule.",
    ],
    achievements: [
      "Achieved roughly 30% reduction in processing time through backend and UI improvements.",
      "Enhanced user experience with clearer workflows and faster interactions.",
      "Delivered modules that were actively used in healthcare operations.",
    ],
  },
];

export const tools = [vs, figma, firebase, github, ms, mongodb, postgresql]
