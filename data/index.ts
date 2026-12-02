import { FaInstagram, FaGithub, FaLinkedinIn } from "react-icons/fa";
export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Tech", link: "#tech" },
  { name: "Services", link: "#services" }, 
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "Currently sharpening my skills across the stack",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-3",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "3D Solar System Planets to Explore",
    des: "Explore the wonders of our solar system with this captivating 3D simulation of the planets using Three.js.",
    img: "/p1.svg",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/fm.svg"],
    link: "/ui.earth.com",
  },
  {
    id: 2,
    title: "Yoom - Video Conferencing App",
    des: "Simplify your video conferencing experience with Yoom. Seamlessly connect with colleagues and friends.",
    img: "/p2.svg",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/stream.svg", "/c.svg"],
    link: "/ui.yoom.com",
  },
  {
    id: 3,
    title: "AI Image SaaS - Canva Application",
    des: "A REAL Software-as-a-Service app with AI features and a payments and credits system using the latest tech stack.",
    img: "/p3.svg",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/c.svg"],
    link: "/ui.aiimg.com",
  },
  {
    id: 4,
    title: "Animated Apple Iphone 3D Website",
    des: "Recreated the Apple iPhone 15 Pro website, combining GSAP animations and Three.js 3D effects..",
    img: "/p4.svg",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.svg"],
    link: "/ui.apple.com",
  },
];

export const techStack = [
  { name: "VS Code", icon: "vscode", color: "#007ACC" },
  { name: "Git", icon: "git", color: "#F05032" },
  { name: "GitHub", icon: "github", color: "#FFFFFF" },
  { name: "Python", icon: "python", color: "#3776AB" },
  { name: "SQL", icon: "mysql", color: "#4479A1" },
  { name: "MongoDB", icon: "mongodb", color: "#47A248" },
  { name: "React", icon: "react", color: "#61DAFB" },
  { name: "Node.js", icon: "node", color: "#5FA04E" },
  { name: "Next.js", icon: "next", color: "#FFFFFF" },
  { name: "JavaScript", icon: "js", color: "#F7DF1E" },
  { name: "TypeScript", icon: "ts", color: "#3178C6" },
   { name: "Vercel", icon: "vercel", color: "#FFFFFF" },
  { name: "Lightroom", icon: "lightroom", color: "#31A8FF" },
];


export const services = [
  {
    id: 1,
    title: "Data Analysis & Insights",
    desc: "Cleaning, exploring and visualising data with Python and SQL to find patterns and support decisions.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
  id: 2,
  title: "Data Engineering & Computer Vision",
  desc: "Building ETL workflows, managing structured databases and developing real-time computer vision applications using Python and OpenCV.",
  className: "md:col-span-2",
  thumbnail: "/exp2.svg",
},
  {
    id: 3,
    title: "MERN Stack Development",
    desc: "Building full stack web apps with MongoDB, Express, React and Node.js, from UI to API.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Photo Editing & Visual Design",
    desc: "Retouching, colour grading and compositing to give visuals a polished, professional look.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },

];

export const socialMedia = [
  {
    id: 1,
    icon: FaGithub,
    link: "https://github.com/debraj170806-web",
  },
  {
    id: 2,
    icon: FaInstagram,
    link: "https://instagram.com/debrajjjj__",
  },
  {
    id: 3,
    icon: FaLinkedinIn,
    link: "https://linkedin.com/in/debraj-sil",
  },
];