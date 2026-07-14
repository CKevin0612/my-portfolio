import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  creator,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  threejs,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Branding & Visual Identity Design",
    icon: creator,
  },
  {
    title: "Print Design (Flyers, Brochures, Business Cards)",
    icon: creator,
  },
  {
    title: "Book Layout & Publication Design",
    icon: creator,
  },
  {
    title: "Typography & Page Formatting",
    icon: creator,
  },
  {
    title: "Photo Editing & Image Enhancement",
    icon: creator,
  },
  {
    title: "Multilingual Typesetting (Gujarati, Hindi, English)",
    icon: creator,
  },
  {
    title: "Print-Ready File Preparation",
    icon: creator,
  },
  {
    title: "Social Media Creative Design",
    icon: creator,
  },
  {
    title: "Marketing Material Design",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences: TExperience[] = [
  {
    title: "Senior Graphic Designer",
    companyName: "Shree Print",
    icon: creator, // you can change later
    iconBg: "#ffffff",
    date: "Dec 2025 - Present",
    points: [
      "Designing branding and marketing materials for various clients",
      "Creating print-ready designs for brochures, flyers, and business cards",
      "Handling book publication layouts using Adobe InDesign",
      "Ensuring high-quality output for professional printing",
    ],
  },
  {
    title: "Freelance Graphic Designer",
    companyName: "Self-employed",
    icon: creator,
    iconBg: "#ffffff",
    date: "Jan 2016 - Present",
    points: [
      "Delivered 100+ design projects including logos and branding materials",
      "Created brochures, business cards, and promotional graphics",
      "Specialized in book publication layout and formatting",
      "Worked with multiple clients across different industries",
    ],
  },
  {
    title: "Graphic Designer",
    companyName: "Jangid Solar Energy Pvt. Ltd.",
    icon: creator,
    iconBg: "#ffffff",
    date: "Dec 2024 - Oct 2025",
    points: [
      "Designed social media creatives and marketing campaigns",
      "Managed Facebook and Instagram advertisements",
      "Improved brand visuals and promotional materials",
    ],
  },
  {
    title: "Graphic Designer",
    companyName: "Lajja Publication",
    icon: creator,
    iconBg: "#ffffff",
    date: "Jan 2024 - Mar 2025",
    points: [
      "Designed book layouts in Gujarati, Hindi, and English",
      "Managed typography and structured page formatting",
      "Prepared print-ready files for publication",
    ],
  },
  {
    title: "Graphic Designer",
    companyName: "Gopi Colour Zerox",
    icon: creator,
    iconBg: "#ffffff",
    date: "Jan 2020 - Dec 2023",
    points: [
      "Created branding and print materials for local businesses",
      "Designed flyers, brochures, and marketing creatives",
    ],
  },
];

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects: TProject[] = [
  {
    name: "Logo Design",
    description: "Creative logo designs for businesses, brands and organizations.",
    tags: [
      { name: "CorelDRAW", color: "blue-text-gradient" },
      { name: "Photoshop", color: "green-text-gradient" },
    ],
    image: "/portfolio/logos/cover.jpg",
    sourceCodeLink: "#",
  },
  {
    name: "Banner Design",
    description: "Outdoor banners, flex banners, event banners and promotional designs.",
    tags: [
      { name: "CorelDRAW", color: "blue-text-gradient" },
      { name: "Print", color: "pink-text-gradient" },
    ],
    image: "/portfolio/banners/cover.jpg",
    sourceCodeLink: "#",
  },
  {
    name: "Visiting Cards",
    description: "Professional business card designs for companies and individuals.",
    tags: [
      { name: "Branding", color: "green-text-gradient" },
      { name: "Print", color: "pink-text-gradient" },
    ],
    image: "/portfolio/visiting-cards/cover.jpg",
    sourceCodeLink: "#",
  },
  {
    name: "Book Design",
    description: "Book layouts, covers and publication-ready files.",
    tags: [
      { name: "InDesign", color: "blue-text-gradient" },
      { name: "Typography", color: "green-text-gradient" },
    ],
    image: "/portfolio/books/cover.jpg",
    sourceCodeLink: "#",
  },
  {
    name: "Invitation Cards",
    description: "Wedding, birthday and festival invitation card designs.",
    tags: [
      { name: "Print", color: "pink-text-gradient" },
      { name: "Creative", color: "green-text-gradient" },
    ],
    image: "/portfolio/invitations/cover.jpg",
    sourceCodeLink: "#",
  },
  {
    name: "Photo Editing",
    description: "Professional photo retouching, restoration and enhancement.",
    tags: [
      { name: "Photoshop", color: "blue-text-gradient" },
    ],
    image: "/portfolio/photo-editing/cover.jpg",
    sourceCodeLink: "#",
  },
];

export { services, technologies, experiences, testimonials, projects };
