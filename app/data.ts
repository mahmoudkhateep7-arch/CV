import { Mail, Phone, MessageSquare, Globe } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const arr = [
  {
    title: "GSAP Cocktail Studio",
    tech: ["Next.js", "GSAP", "Tailwind CSS", "ScrollTrigger"],
    desc: "Immersive landing page featuring advanced GSAP scroll animations, timeline controls, and responsive visual storytelling.",
    github: "https://github.com/mahmoudkhateep7-arch/GSAP-Cocktail",
    live: "https://gsap-cocktail-iota-five.vercel.app/"
  },
  {
    title: "Spaceman 3D Experience",
    tech: ["Next.js", "Three.js", "React Three Fiber", "GSAP", "Tailwind CSS"],
    desc: "Interactive 3D web experience combining immersive Three.js models, smooth camera tracks, and dynamic GSAP text overlays.",
    github: "https://github.com/mahmoudkhateep7-arch/spaceman",
    live: "https://spaceman-sepia.vercel.app/#home"
  },
  {
    title: "React Patterns & Challenges Collection",
    tech: ["React.js", "Tailwind CSS", "React Hooks", "REST APIs"],
    desc: "A massive compilation of 25 mini-applications across 2 main pages, showcasing game logic, dark mode toggles, and asynchronous data fetching.",
    github: "https://github.com/mahmoudkhateep7-arch/25-React-JS-Projects-for-Interview",
    live: "https://25-react-js-projects-for-interview.vercel.app/"
  },
  {
    title: "Shopsy E-Commerce Platform",
    tech: ["React.js", "Framer Motion", "Tailwind CSS", "Lucide React"],
    desc: "A vibrant retail application featuring responsive product grids, animated promotion banners, discount countdowns, and fluid modal workflows.",
    github: "https://github.com/mahmoudkhateep7-arch/animated-porttry1",
    live: "https://animated-porttry1.vercel.app/"
  },
  {
    "title": "EduBridge - Online Learning Platform",
    "tech": ["React.js", "TypeScript", "Tailwind CSS", "JavaScript", "CSS"],
    "desc": "A modern, highly responsive online education landing page featuring dynamic course listings, detailed pricing sections, and localized user testimonials.",
    "github": "https://github.com/mahmoudkhateep7-arch/EdueBridge",
    "live": "https://edue-bridge-one.vercel.app/"
  }

];

const headerLinksArray = [
  {
    got_to: '',
    text: 'mahmoudkhateep7@gmail.com',
    Icona: Mail,
    icon_coloe: 'text-green-400 print:text-black',
    text_color: 'text-green-800 print:text-black'
  },
  {
    got_to: '',
    text: '+20 01010630656',
    Icona: Phone,
    icon_coloe: 'text-black ',
    text_color: 'text-black '
  },
  {
    got_to: '',
    text: '+20 01010630656',
    Icona: MessageSquare,
    icon_coloe: 'text-green-400 print:text-black',
    text_color: 'text-green-800 print:text-black'
  },
  {
    got_to: 'https://github.com/mahmoudkhateep7-arch',
    text: 'github.com/mahmoudkhateep7-arch',
    Icona: FaGithub,
    icon_coloe: 'text-black',
    text_color: 'text-blue-500 '
  }

]
const skillsArray = [
  { text: 'Core Expertise', desc: 'Next.js, React, TypeScript, JavaScript (ES6+), HTML5, CSS3' }
  ,
  { text: 'Styling & UI', desc: 'Tailwind CSS, GSAP (Animations), Responsive Design' },
  { text: 'Backend & Tools', desc: 'RESTful APIs, Node.js, Express, MongoDB, Mongoose, Git, GitHub' },
  { text: 'Familiar with', desc: 'Sass, Bootstrap' },

]
const role = 'Front-End / Next.js Developer'
const Name = 'Mahmoud Khateep'
const Featured_Projects = 'Featured Projects'
const Skills = 'Skills'
const Languages = 'Languages'
const LanguagesArray = [
  { lang: 'Arabic', level: 'Native', commaa: '-' },
  { lang: 'English', level: 'Professional', commaa: '*' }

]
const travel_agancy =
{
  title: "Travel  Agency",
  tech: ["React.js", "Next.js", "Tailwind CSS", "TypeScript"],
  desc: "A fully responsive booking platform featuring intuitive navigation layouts, fluid interactive components, and modular frontend architectures.",
  github: "https://github.com/mahmoudkhateep7-arch/travelabosalem",
  live: "https://travelabosalem.vercel.app/#home"
}

const Profile = 'Profile'
const Profile_desc = `
                Front-End Developer specializing in React, Next.js, and TypeScript. Experienced in building responsive, performant web applications with modern UI patterns, API integrations, and animation-driven user experiences.

`
export { travel_agancy, Profile_desc, Profile, LanguagesArray, Languages, arr, role, Name, headerLinksArray, Featured_Projects, Skills, skillsArray };
