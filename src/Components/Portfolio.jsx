import { useState, useEffect, useRef } from 'react';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSun, FiMoon } from 'react-icons/fi';
import { SiPython, SiReact, SiLaravel, SiMysql, SiCisco } from 'react-icons/si';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import profileImage from '../assets/adnan.jpg';
import { FaBlog } from 'react-icons/fa';
// import img1 from '../assets/img01.jpg';
// import img2 from '../assets/heart.webp';

// ProjectCard Component
const ProjectCard = ({ project, darkMode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className={`p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-800'}`}
    >
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-48 object-cover rounded-md mb-4 hover:scale-105 transition-transform duration-300"
      />
      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
      <p className="mb-2">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-2">
        {project.tech.map((tech, i) => (
          <span 
            key={i}
            className={`px-2 py-1 text-xs rounded-full ${darkMode ? 'bg-gray-600' : 'bg-gray-100'}`}
          >
            {tech}
          </span>
        ))}
      </div>
      <p className="text-sm">{project.year}</p>
    </motion.div>
  );
};

// ExperienceTimeline Component
const ExperienceTimeline = ({ experience, darkMode }) => {
  return (
    <div className="space-y-8">
      {experience.map((exp, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className={`p-6 border-l-4 ${darkMode ? 'border-blue-400 bg-gray-700' : 'border-blue-600 bg-gray-100'} rounded-md`}
        >
          <h4 className="text-lg font-bold">{exp.role} at {exp.company}</h4>
          <p className="text-sm mb-2">{exp.period}</p>
          <ul className="list-disc list-inside space-y-1">
            {exp.responsibilities.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
};

// Main Portfolio Component
const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        headerRef.current?.classList.add('scrolled');
      } else {
        headerRef.current?.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "Restaurent Management System Using MERN",
      description: "A feature-rich web application for managing restaurant operations including menu management, order processing, and user authentication.",
      tech: ['React', 'Node', 'MongoDB', 'Express'],
 
      link: 'https://bistro-boss-16fd1.web.app/',
      year: 2025
    },
  
     {
      title: "Crowdcube Funding Using MERN",
      description: "A crowdfunding platform that allows users to create, browse, and donate campaigns.includes secure user authentication, campaign filtering, and real-time donation tracking.",
 tech: ['React', 'Node', 'MongoDB', 'Express'],      
      link: 'https://assignment-10-client-68604.web.app/',
      year: 2024
    },
      {
      title: "Online Group-Study Assignment System Using MERN ",
      description: "A collaborative platform for students to create and manage group assignments. Features include real-time task tracking, group creation, and assignment submission.",
 tech: ['React', 'Node', 'MongoDB', 'Express'],      
      link: 'https://assignment-11-3ff15.web.app/ ',
      year: 2025
    },
 {
      title: "Dream-11 Selection Using React ",
      description: "A fantasy team builder web app inspired by Dream11. Users can pick players, manage lineups, and view performance stats.",
 tech: ['JavaScript', 'React', 'Tailwind CSS'],      
      link: 'https://assignment-10-client-68604.web.app/',
      year: 2024
    },
    {
      title: "Gadget Heaven Using React ",
      description: "An e-commerce frontend for showcasing and exploring gadgets. Built using React.js with dynamic routing, reusable components, and responsive design.",
 tech: ['JavaScript', 'React', 'Tailwind CSS'],      
      link: 'https://massive-pipe.surge.sh/',
      year: 2024
    },
    {
      title: "Face Emotion Detection Using Machine Learning  ",
      description: " A deep learning-based application that detects and classifies facial emotions from images.Utilizes OpenCV and TensorFlow to recognize emotions like happiness, sadness, anger, and surprise with real-time feedback. ",
 tech: ['Python', 'Keras', 'CNN'],      
      link: 'https://colab.research.google.com/drive/1b6JHjO0oCgV8IxJclxqhR_6FqOeQu26Z?usp=sharing',
      year: 2024
    }
  ];
const blogs = [
    {
      id: 1,
      title: "Getting Started with MERN Stack",
      excerpt: "A comprehensive guide to building your first MERN application",
      date: "Mar 15, 2024",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Understanding React Hooks",
      excerpt: "Deep dive into useState, useEffect, and custom hooks",
      date: "Feb 28, 2024",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "Machine Learning Basics",
      excerpt: "Introduction to ML concepts for web developers",
      date: "Jan 20, 2024",
      readTime: "10 min read"
    }
  ];

  // const experience = [
  //   {
  //     role: "IT Officer",
  //     company: "Government Pleader's Office",
  //     period: "Nov 2024 - Apr 2025",
  //     responsibilities: [
  //       "Modernized document systems for 50+ professionals",
  //       "Reduced data breaches by 40%",
  //       "Supported court management systems"
  //     ]
  //   },
  //   {
  //     role: "Freelance Developer",
  //     company: "Self-Employed",
  //     period: "2021 - Present",
  //     responsibilities: [
  //       "Built custom solutions for 12+ businesses",
  //       "Digitized manual workflows",
  //       "Mentored 3 junior devs"
  //     ]
  //   }
  // ];

  return (
    <div className={`font-sans w-13/14 mx-auto ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
      {/* Header */}
      <header 
        ref={headerRef} 
        className={`fixed w-11/14  opacity-80  ${darkMode ? 'bg-gray-800' : 'bg-white w-[1130px]'} shadow-sm z-50 transition-all duration-300`}
      >
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold"
          >
            <span className="text-blue-900 uppercase"> kazi mohammad Adnan Absar </span>
          </motion.div>
          
          <div className="flex items-center space-x-6 justify-end  mr-32">
            <nav className="hidden md:flex space-x-6">
              {['Home', 'Projects',  'Skills', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`hover:text-blue-600 transition-colors ${activeSection === item.toLowerCase() ? 'text-blue-600' : ''}`}
                  whileHover={{ scale: 1.05 }}
                >
                  {item}
                </motion.a>
              ))}
            </nav>
            
            <motion.button 
              onClick={() => setDarkMode(!darkMode)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <FiSun className="text-yellow-300" /> : <FiMoon />}
            </motion.button>
            
            <button 
              onClick={() => setMenuOpen(!menuOpen)} 
              className="md:hidden focus:outline-none"
            >
              <div className="space-y-1">
                <span className={`block h-0.5 w-6 transition-all ${darkMode ? 'bg-white' : 'bg-gray-800'} ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`block h-0.5 w-6 ${darkMode ? 'bg-white' : 'bg-gray-800'} ${menuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`block h-0.5 w-6 transition-all ${darkMode ? 'bg-white' : 'bg-gray-800'} ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden px-6 py-4 bg-gray-900 dark:bg-gray-800"
          >
            <nav className="flex flex-col space-y-4">
              {['Home', 'Projects', 'Skills', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-base font-medium hover:text-blue-600 dark:hover:text-blue-400"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className={`pt-32 pb-20 px-6 ${darkMode ? 'bg-gray-800' : 'bg-gradient-to-r from-blue-50 to-gray-50'}`}>
        <div className="container mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-12 md:mb-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <TypeAnimation
                sequence={[
                  "Assalamualaikum, I'm Kazi Mohammad Adnan Absar",
                  1000,
                  ]}
                speed={50}
                repeat={Infinity}
                className="text-4xl md:text-4xl font-bold mb-6 block"
              />
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 1.5 }}
                className="h-1 bg-blue-600 mt-2"
              />
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-2xl md:text-3xl mb-4"
            >
            A Passionate Junior Full Stack Web Developer(MERN) &
            AI Enthusiast 
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-lg mb-6 max-w-xl"
            >
              I’m a CSE student and self-taught developer specializing in the MERN stack. I love turning ideas into full-stack web apps and exploring AI & machine learning on the side. Always learning, always building!
              <br />
            
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="flex gap-4"
            >
              <a 
                href="#projects" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-md transition-all duration-300 hover:shadow-lg"
              >
                View My Work
              </a>
              <a 
                href="#contact" 
                className="border border-blue-600 hover:border-blue-700 text-blue-600 hover:text-blue-700 px-5 py-3 rounded-md transition-all duration-300 hover:shadow-lg dark:border-blue-400 dark:text-blue-400 dark:hover:bg-gray-700"
              >
                Contact Me
              </a>
<a 
  href="/My_Resume.pdf" 
  download="My_Resume.pdf"
  className="border border-blue-600 hover:border-blue-700 text-blue-600 hover:text-blue-700 px-5 py-3 rounded-md transition-all duration-300 hover:shadow-lg dark:border-blue-400 dark:text-blue-400 dark:hover:bg-gray-700"
>
  Download CV
</a>


            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="md:w-1/2 flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className={`absolute inset-0 rounded-full overflow-hidden border-4 ${darkMode ? 'border-gray-600' : 'border-white'} shadow-xl`}>
                <img 
                  src={profileImage}
                  alt="Iftikhar Chowdhury"
                  className="w-full h-full  hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -inset-4 rounded-full border-2 border-blue-400 opacity-20 animate-pulse"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-6 bg-blue-50 dark:bg-slate-800">
  <h3 className="text-3xl font-semibold mb-10 text-center text-blue-900 dark:text-blue-300">Latest Projects</h3>
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {projects.map((project, i) => (
      <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
        <h4 className="text-xl font-bold mb-2 text-black dark:text-blue-400">{project.title}</h4>
        <p className="text-sm text-left text-gray-700 dark:text-gray-300 mb-2">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-2">
          {project.tech.map((tech, j) => (
            <span
              key={j}
              className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full dark:bg-blue-900 dark:text-white"
            >
              {tech}
            </span>
          ))}
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 dark:text-blue-400 underline text-sm"
        >
          Live Project
        </a>
      </div>
    ))}
  </div>
</section>

      {/* Experience Section */}
      {/* <section id="experience" className="py-20 px-6 bg-gray-100 dark:bg-gray-900">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl text-blue-900 font-bold text-center mb-12"
          >
            Professional Experience
          </motion.h2>
          <ExperienceTimeline experience={experience} darkMode={darkMode} />
        </div>
      </section> */}

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 dark:bg-gray-800">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl text-blue-900  font-bold text-center mb-12"
          >
            Technical Expertise
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >

<div className={`p-6 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h3 className={`text-xl font-bold mb-4 flex items-center ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                <SiReact className="text-blue-600 mr-3 text-2xl" />
                Web Development
              </h3>
              <ul className="space-y-2">
                {['HTML,CSS','Tailwind CSS ,Bootstrap , Daisy UI','JavaScript', 'React', 'Node.JS', 'Express.JS', ].map((skill, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.3 }}
                    viewport={{ once: true }}
                    className="flex items-center"
                  >
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    <span>{skill}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className={`p-6 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h3 className={`text-xl font-bold mb-4 flex items-center ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                <SiPython className="text-blue-600 mr-3 text-2xl" />
                Data Science & AI
              </h3>
              <ul className="space-y-2">
                {['Python', 'Pandas', 'Scikit-learn', 'TensorFlow', 'CNN' , 'Keras'].map((skill, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.3 }}
                    viewport={{ once: true }}
                    className="flex items-center"
                  >
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    <span>{skill}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            

            <div className={`p-6 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h3 className={`text-xl font-bold mb-4 flex items-center ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                <SiMysql className="text-blue-600 mr-3 text-2xl" />
                Database & Hosting
              </h3>
              <ul className="space-y-2">
                {[ 'MongoDB', 'Firebase','MySQL', 'XAMPP', 'Vercel','Netlify , Surge'].map((skill, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.3 }}
                    viewport={{ once: true }}
                    className="flex items-center"
                  >
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    <span>{skill}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

{/* Certifications  */}

{/* <section id="skills" className="py-20 px-6 dark:bg-gray-800">
  <div className="container mx-auto">
    <motion.h2
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-3xl text-blue-900 font-bold text-center mb-12"
    >
      Certifications & Achievements
    </motion.h2>

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
    > 
      {[
        "Front-End Development",
        "British Council's English Course – C1 Level",
        "Professional Video Editing",
        "International Leadership Competition",
        "Premium English Course",
        "UI/UX Design",
        "Digital Marketing",
        "CCNA: Introduction to Networks",
        "Microsoft Office",
        "Data Analysis with Excel",
        "Digital Literacy"
      ].map((cert, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05, duration: 0.3 }}
          viewport={{ once: true }}
          className={`p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-50 text-gray-900'} flex items-start`}
        >
          <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 mt-2"></span>
          <span>{cert}</span>
        </motion.div>
      ))}
    </motion.div>
  </div>
</section> */}

{/* Blog Section */}
<section id="blog" className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
  <div className="max-w-7xl mx-auto">
    {/* Section Header */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-center mb-12"
    >
      <div className="inline-flex items-center justify-center p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4">
        <FaBlog className="text-3xl text-blue-600 dark:text-blue-400" />
      </div>
      <h2 className="text-3xl font-bold mb-4">Latest Blog Posts</h2>
      <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
        Thoughts, tutorials, and insights about web development and technology
      </p>
    </motion.div>

    {/* Blog Cards Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogs.map((blog, index) => (
        <motion.div
          key={blog.id}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          viewport={{ once: true }}
          className={`rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 flex flex-col justify-between ${
            darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-800'
          }`}
        >
          <div>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
              <span>{blog.date}</span>
              <span className="mx-2">•</span>
              <span>{blog.readTime}</span>
            </div>
            <h3 className="text-xl font-bold mb-3">{blog.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{blog.excerpt}</p>
          </div>
          <a
            href={`/blog/${blog.id}`}
            className="mt-auto text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium inline-flex items-center"
          >
            Read More <span className="ml-1">→</span>
          </a>
        </motion.div>
      ))}
    </div>

    {/* View All Button */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      viewport={{ once: true }}
      className="text-center mt-12"
    >
      <a
        href="/blog"
        className="inline-flex items-center space-x-2 px-6 py-3 border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition-all duration-300"
      >
        <span>View All Posts</span>
        <span>→</span>
      </a>
    </motion.div>
  </div>
</section>

 
      {/* Contact Section */}
    <section id="contact" className="py-20 px-6 bg-gray-900 text-white">
  <div className="container mx-auto">
    {/* Header */}
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
      <p className="text-blue-100 max-w-2xl mx-auto">
        Have a project in mind or want to discuss opportunities? I'd love to hear from you.
      </p>
    </div>

    <div className="grid gap-12 grid-cols-1 md:grid-cols-2 items-center justify-center">
      {/* Contact Info */}
      <div>
        <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
        
        <div className="space-y-6 ml-16">
          {/* Email */}
          <div className="flex items-center ml-12">
            <FiMail className="text-xl mt-2 mr-4" />
            <div className="text-center">
              <p className="text-blue-100">Email</p>
              <p className="font-medium">mdadnanjilan1234@gmail.com</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center ml-12">
            <FiPhone className="text-xl mt-1 mr-4" />
            <div className='ml-13'>
              <p className="text-blue-100">Phone</p>
              <p className="font-medium">+8801854954211</p>
            </div>
          </div>



          {/* Address */}
          <div className="flex items-center ml-10 ">
            <FiMapPin className="text-xl  mr-4 -mt-12" />
            <div className=''>
              <p className="text-blue-100 ">Present Address:</p>
              <p className="font-medium">Badurthola, Bahoddarhat, Chattogram</p>
              <p className="text-blue-100 mt-2">Permanent Address:</p>
              <p className="font-medium">Gahira, Raozan, Chattogram.</p>
             
            </div>
          </div>
        </div>




        {/* Social Links */}
        <div className="mt-12">
          <h4 className="text-xl font-semibold mb-4">Connect with me</h4>
          <div className="flex space-x-4 items-center justify-center">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-900 hover:bg-blue-800 w-12 h-12 rounded-full flex items-center justify-center transition-colors"
            >
              <FiLinkedin className="text-xl" />
            </a>
            <a
              href="https://github.com/KM-Adnan-Absar"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-900 hover:bg-blue-800 w-12 h-12 rounded-full flex items-center justify-center transition-colors"
            >
              <FiGithub className="text-xl" />
            </a>
            <a
              href="https://wa.me/+8801854954211"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-900 hover:bg-blue-800 w-12 h-12 rounded-full flex items-center justify-center transition-colors"
            >
              <FiPhone className="text-xl" />
            </a>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div>
        <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>
        <form className="space-y-4">
          {/* Name & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block mb-2 text-blue-100">Name</label>
              <input
                type="text"
                id="name"
                placeholder="Your name"
                className="w-full px-4 py-3 bg-white border border-blue-600 rounded-md focus:outline-none focus:ring-2 focus:ring-white text-black placeholder-blue-400"
              />
            </div>
            <div>
              <label htmlFor="email" className="block mb-2 text-blue-100">Email</label>
              <input
                type="email"
                id="email"
                placeholder="your.email@example.com"
                className="w-full px-4 py-3 bg-white border border-blue-600 rounded-md focus:outline-none focus:ring-2 focus:ring-white text-black placeholder-blue-400"
              />
            </div>
          </div>

          {/* Subject */}
          <div>
            <label htmlFor="subject" className="block mb-2 text-blue-100">Subject</label>
            <input
              type="text"
              id="subject"
              placeholder="What's this about?"
              className="w-full px-4 py-3 bg-white border border-blue-600 rounded-md focus:outline-none focus:ring-2 focus:ring-white text-black placeholder-blue-400"
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block mb-2 text-blue-100">Message</label>
            <textarea
              id="message"
              rows="5"
              placeholder="Tell me about your project..."
              className="w-full px-4 py-3 bg-white border border-blue-600 rounded-md focus:outline-none focus:ring-2 focus:ring-white text-black placeholder-blue-400"
            ></textarea>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-white text-blue-700 hover:bg-gray-100 px-6 py-3 rounded-md font-medium transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  </div>
</section>


      {/* Footer */}
      <footer className="py-8 px-6 bg-gray-900 text-white text-center">
        <div className="container mx-auto">
          <p>&copy; {new Date().getFullYear()} kazi mohammad Adnan Absar. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;



