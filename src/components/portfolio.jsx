// src/components/portfolio.jsx
import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Menu, X, Code, Wrench, BookOpen } from 'lucide-react';

// Navigation Component
const Navigation = ({ activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'Projects', 'Skills', 'Contact'];

  const scrollToSection = (section) => {
    const element = document.getElementById(section.toLowerCase());
    element?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(section.toLowerCase());
    setIsOpen(false);
  };

return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-gray-900/95 backdrop-blur-md shadow-2xl border-b border-blue-500/20' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="text-3xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight" style={{ fontFamily: "'Space Grotesk', 'Orbitron', 'Rajdhani', sans-serif", letterSpacing: '0.02em' }}>
           MY PORTFOLIO
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-2 bg-gray-800/50 rounded-full px-2 py-2 backdrop-blur-sm border border-gray-700/50">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeSection === item.toLowerCase()
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/50 scale-105'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left py-2 text-gray-300 hover:text-blue-400"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero Section
const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white px-4">
      <div className="max-w-4xl text-center">
        <div className="mb-8">
          <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-400 to-purple-600 p-1">
            <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-6xl font-bold">
              MR
            </div>
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Mansar Randa
        </h1>
        <p className="text-2xl md:text-3xl mb-6 text-gray-300">Software Engineering <br></br> Trainee Lawyer</p>
         
        <p className="text-lg md:text-xl mb-8 text-gray-400 max-w-2xl mx-auto">
          Dual-trained in Law and Software Engineering, I combine legal expertise with technical skills to
          contribute to the digital transformation of the legal sector. My background as a Trainee Lawyer and
          my training in UI/UX design, Figma, Flutter, and JavaFX allow me to design and develop intuitive
          digital solutions adapted to complex legal environments.
        </p>
        <button
          onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
          className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
        >
          View My Work
        </button>
      </div>
    </section>
  );
};

// Project Card Component
const ProjectCard = ({ project }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 duration-300">
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
        <p className="text-gray-400 mb-4 min-h-20">{project.description}</p>
        
        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-2">Tech Stack:</p>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-blue-500 bg-opacity-20 text-blue-300 rounded-full text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Github size={18} />
            GitHub
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <ExternalLink size={18} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

// Projects Section
const Projects = () => {
  const projects = [
  {
    id: 1,
    title: "Lab 1 – HTML & CSS Fundamentals",
    description:
      "Design of static web pages using HTML and CSS, with modern layout, responsive design and good accessibility practices.",
    techStack: ["HTML", "CSS", "Responsive Design"],
    github: "https://github.com/Meriem12102004/CAW-lab1",
    demo: "https://lab7-abdelouahab-mansar-g1-ddbo-b64bz7zyr.vercel.app/"
  },
  {
    id: 2,
    title: "Lab 2 – Git & GitHub Version Control",
    description:
      "Using Git for version control: creating repositories, managing branches, commits, and collaborating via GitHub.",
    techStack: ["Git", "GitHub"],
    github: "https://github.com/Meriem12102004",
    demo: null
  },
  {
    id: 3,
    title: "Lab 3 – Node.js & NPM Basics",
    description:
      "Introduction to the Node.js environment, creation of JavaScript server-side scripts and dependency management with NPM.",
    techStack: ["Node.js", "NPM", "JavaScript"],
    github: "https://github.com/Meriem12102004/CAW-Lab3-NodeJS.git",
    demo: null
  },
  {
    id: 4,
    title: "Lab 4 – Unit Testing with Jest",
    description:
      "Setting up unit and functional tests with Jest to verify the reliability and quality of JavaScript code.",
    techStack: ["Jest", "Unit Testing"],
    github: "https://github.com/Meriem12102004/Caw_labs4_Abdelouahab_Mansar",
    demo: null
  },
  {
    id: 5,
    title: "Lab 5 – React Components",
    description:
      "Development of reusable React components using JSX, props and state to create dynamic interfaces.",
    techStack: ["React", "JSX", "Components"],
    github: "https://github.com/Meriem12102004/lab5-react",
    demo: "https://lab5-react-hazel.vercel.app/"
  },
  {
    id: 6,
    title: "Lab 6 – React with Vite",
    description:
      "Creation of a React project with Vite, quick setup of the development environment and use of hot reload.",
    techStack: ["Vite", "React", "Build Tools"],
    github: "https://github.com/Meriem12102004/lab6-myfirstvite.git",
    demo: "https://caw-lab1-vl9n.vercel.app/"
  },
  {
    id: 7,
    title: "Lab 7 – Kanban Board Application",
    description:
      "Development of a Kanban application allowing task management, column organization and user interaction.",
    techStack: ["React", "Drag & Drop"],
    github: "https://github.com/Meriem12102004/lab7-Abdelouahab_Mansar_G1.git",
    demo: "https://lab7-abdelouahab-mansar-g1-ftk49ndro-meriem12102004s-projects.vercel.app/"
  }
];


  return (
    <section id="projects" className="min-h-screen bg-gray-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">My Projects</h2>
          <p className="text-xl text-gray-400">Labs completed during M1.STIC semester</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Skills Section
const Skills = () => {
  const skillCategories = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Languages",
      skills: ["HTML/CSS","JavaScript", "Java", "MySQL", "Python"]
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Frameworks & Libraries",
      skills: ["React", "Vite", "Flutter", "javaFx"]
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Tools & Others",
      skills: ["Git & GitHub", "Figma", "Canva"]
    }
  ];

  return (
    <section id="skills" className="min-h-screen bg-gray-800 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Skills & Technologies</h2>
          <p className="text-xl text-gray-400">Technologies I've learned and worked with</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="bg-gray-900 p-8 rounded-lg shadow-xl">
              <div className="text-blue-400 mb-4 flex justify-center">
                {category.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill, skillIdx) => (
                  <li
                    key={skillIdx}
                    className="text-gray-300 text-center py-2 px-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


/* ===================== CONTACT ===================== */
const Contact = () => (
  <section id="contact" className="bg-gray-900 py-20 px-6">
    {/* Let's Work Together Section */}
   <div className="max-w-5xl mx-auto text-center mb-16">
      <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
        Let's Work Together
      </h2>
      <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
        Have a project in mind or want to discuss a collaboration? 
        I'd love to hear from you and explore how I can help bring 
        your ideas to life.
      </p>
      <div className="flex flex-wrap justify-center gap-6 mb-12">
        <a 
          href="mailto:randamansar1@gmail.com"
          className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
        >
          <Mail className="w-8 h-8 text-blue-400 mx-auto mb-3" />
          <p className="text-gray-300 font-semibold">Email</p>
          <p className="text-gray-500 text-sm">randamansar1@gmail.com</p>
        </a>
        <a 
          href="https://github.com/Dotch-randa"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
        >
          <Github className="w-8 h-8 text-purple-400 mx-auto mb-3" />
          <p className="text-gray-300 font-semibold">GitHub</p>
          <p className="text-gray-500 text-sm">Dotch-randa</p>
        </a>
        <a 
          href="https://www.linkedin.com/in/randa-mansar"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-pink-500/50 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
        >
          <Linkedin className="w-8 h-8 text-pink-400 mx-auto mb-3" />
          <p className="text-gray-300 font-semibold">LinkedIn</p>
          <p className="text-gray-500 text-sm">@RandaMansar</p>
        </a>
      </div>
    </div>
    {/* Send Message Form */}
    <div className="max-w-4xl mx-auto bg-white/5 p-10 rounded-3xl border border-white/10">
      <h2 className="text-4xl font-bold text-white text-center mb-8">
        Send a Message
      </h2>
      <form
        action="https://formspree.io/f/xdaogzar"
        method="POST"
        target="_blank"
        className="space-y-6"
      >
        <input
          type="text"
          name="name"
          placeholder="Your name"
          required
          className="w-full px-6 py-4 bg-white/10 rounded-xl text-white"
        />
        <input
          type="email"
          name="email"
          placeholder="Your email"
          required
          className="w-full px-6 py-4 bg-white/10 rounded-xl text-white"
        />
        <textarea
          name="message"
          rows="5"
          placeholder="Your message"
          required
          className="w-full px-6 py-4 bg-white/10 rounded-xl text-white"
        />
        <button className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-bold text-white">
          Send
        </button>
      </form>
    </div>
  </section>
);

/* ===================== FOOTER ===================== */
const Footer = () => (
  <footer className="bg-gray-950 py-8 text-center text-gray-400">
    <p>© 2025 Mansar Randa</p>
    <div className="flex justify-center gap-6 mt-4">
      <a href="https://github.com/Dotch-randa">
        <Github />
      </a>
      <a href="https://linkedin.com">
        <Linkedin />
      </a>
    </div>
  </footer>
);

/* ===================== MAIN ===================== */
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      ["home", "projects", "skills", "contact"].forEach((id) => {
        const el = document.getElementById(id);
        if (
          el &&
          window.scrollY >= el.offsetTop - 200 &&
          window.scrollY < el.offsetTop + el.offsetHeight
        ) {
          setActiveSection(id);
        }
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-gray-900 min-h-screen">
      <Navigation
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      <Hero />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
