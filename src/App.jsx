import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Github, Linkedin, Mail, Sparkles, ArrowUpRight, Terminal as TerminalIcon, Link2 } from 'lucide-react';

/**
 * DATA: Your Projects
 */
const PROJECTS = [
  {
    id: 1,
    title: "Kakuro",
    category: "Systems Engineering (Rust)",
    description: "A high-performance command-line implementation of the Kakuro logic puzzle. Built with Rust. I engineered a custom Text User Interface (TUI) using the Crossterm library and implemented comprehensive unit testing for game logic validation.",
    tech: ["Rust", "Crossterm", "Algorithms", "GitHub Actions"],
    links: { demo: "#", code: "https://github.com/camikrugel/kakuro" },
    isTerminal: true, 
    asciiArt: `
         3\    14\                 
                                 
       ┌─────┐┌─────┐            
   \\9  |  _  ||  _  | 13\          
       └─────┘└─────┘            
       ┌─────┐┌─────┐┌─────┐     
   \\7  |  _  ||  _  ||  _  |  9\   
       └─────┘└─────┘└─────┘     
              ┌─────┐┌─────┐┌─────┐
          \\6  |  _  ||  _  ||  _  |
              └─────┘└─────┘└─────┘
                     ┌─────┐┌─────┐
                 \\17 |  _  ||  _  |
                     └─────┘└─────┘

    `
  },
  {
    id: 2,
    title: "Portfolio Website",
    category: "Frontend Development",
    description: "This very website! Built from scratch to learn modern React patterns. I implemented a custom 'Sticker' design system using Tailwind v4 configuration, ensuring a unique brand identity. Features include client-side routing and responsive component architecture.",
    tech: ["React", "Tailwind v4", "Vite"],
    links: { demo: "#", code: "#" },
  },
  {
    id: 3,
    title: "Item Diagnostics in R",
    category: "Quantitative Psychology (First Author)",
    description: "First author of the comprehensive primer for `itemDiagnostics`, a tool in the {EGAnet} package. I led the formal analysis, validation, and visualization to prove the method's efficacy. My work focused on translating complex network psychometrics into clear, accessible documentation and tutorials for applied researchers.",
    tech: ["R", "Technical Writing", "Data Visualization", "Exploratory Graph Analysis", "Network Psychometrics"],
    links: { demo: "https://osf.io/preprints/psyarxiv/g57a2_v1", code: "#" },
  },
  {
    id: 4,
      title: "SalesPlayBook",
    category: "Data Science & Predictive Modeling",
    description: "A machine learning pipeline designed to predict sales deal outcomes. I engineered features from anonymized HubSpot CRM data, including deal stages and company metrics. The project utilizes a Random Forest Classifier to achieve high predictive accuracy, aiding sales teams in prioritizing high-value opportunities. It includes a comprehensive data cleaning and visualization workflow.",
    tech: ["Python", "Scikit-Learn", "Pandas", "Matplotlib/Seaborn"],
    links: { demo: "https://sales-deal-prediction-krugel.streamlit.app/", code: "https://github.com/camikrugel/salesplaybook" },
  },
    {
    id: 5,
    title: "Lyfstyl",
    category: "Full Stack Web Dev",
    description: "A comprehensive media tracking application built with Flutter. Users can log, rate, and review their consumption of books, movies, and music. The app features social connectivity, personalized statistics, and trending content discovery powered by integrations with the multiple APIs. It uses Firebase for authentication and real-time data storage.",
    tech: ["Flutter", "Dart", "Firebase", "REST APIs"],
    links: { demo: "https://lyfstyl-gamma.vercel.app/", code: "https://github.com/mo-sank/lyfstyl" },
  },
    {
    id: 6,
    title: "16PF Gender Prediction",
    category: "Data Science & Statistics",
    description: "An in-depth statistical analysis predicting gender based on 49,000+ responses to Cattell's 16 Personality Factor test. I performed dimensionality reduction using Principal Component Analysis (PCA) to distill 162 questions into 22 core traits. The project compares Logistic Regression and LASSO models to identify key predictors, revealing correlations between personality traits and gender.",
    tech: ["R", "PCA", "Logistic Regression", "LASSO", "ggplot2"],
    links: { demo: "#", code: "https://github.com/camikrugel/16pf-gender-prediction" },
  },
];

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

/**
 * NEW COMPONENT: TerminalWindow
 * 
  */
const TerminalWindow = ({ title, children }) => (
  <div className="bg-off-black rounded-lg shadow-xl overflow-hidden font-mono text-sm my-6 border border-gray-800">
    {/* Terminal Header */}
    <div className="bg-gray-800 px-4 py-2 flex items-center gap-2">
      <div className="w-3 h-3 rounded-full bg-red-500"></div>
      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
      <div className="w-3 h-3 rounded-full bg-green-500"></div>
      <span className="ml-2 text-gray-400 text-xs">~/{title.toLowerCase().replace(" ", "-")}</span>
    </div>
    {/* Terminal Body */}
    <div className="p-6 text-green-400 leading-relaxed">
      <span className="text-pink-400">➜</span> <span className="text-blue-400">cargo</span> run <br/>
      {children}
    </div>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const links = [
    { name: 'About', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Resume', path: '#', isExternal: true },
  ];
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-sm border-b-2 border-off-black z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex-shrink-0 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
            <span className="font-display text-3xl text-off-black bg-lavender px-3 py-1 rounded-lg border-2 border-off-black shadow-sticker">CK</span>
          </Link>
          <div className="hidden md:flex space-x-12">
            {links.map((link) => (
              link.isExternal ? (
                <a key={link.name} href={link.path} className="font-display text-xl text-off-black hover:text-lavender-dark transition-colors">{link.name}</a>
              ) : (
                <Link key={link.name} to={link.path} className={`font-display text-xl transition-colors ${isActive(link.path) ? 'text-lavender-dark underline decoration-2 underline-offset-4' : 'text-off-black hover:text-lavender-dark'}`}>{link.name}</Link>
              )
            ))}
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-off-black p-2">{isOpen ? <X size={24} /> : <Menu size={24} />}</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Home = () => {
  return (
    <section className="pt-24 min-h-screen flex items-center justify-center bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
      <div className="max-w-4xl mx-auto px-6 relative">
        <div className="text-center relative z-10">
          <div className="inline-block transform rotate-2 hover:rotate-0 transition-transform">
            <div className="px-6 py-2 mb-8 rounded-full bg-white border-2 border-off-black shadow-sticker flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-lavender-dark border border-off-black"></span>
              <span className="font-body font-bold text-sm tracking-wide text-off-black uppercase">Software & Data</span>
            </div>
          </div>
          <h1 className="font-display text-6xl md:text-8xl text-off-black mb-8 leading-[1.1]">
            <span className="relative inline-block">
              <span className="relative z-10 italic pr-2">Cami Krugel</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-lavender -z-0 transform -rotate-1 rounded-sm border border-off-black"></span>
            </span>
          </h1>
          <p className="font-body text-xl text-gray-800 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            Welcome! I'm Cami, and I am so happy you've made it to my corner of the internet. I am passionate about using data & computing to solve real human problems, with a special interest in understanding thinking and learning.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/projects" className="px-8 py-4 bg-off-black text-white font-display text-xl rounded-full border-2 border-off-black shadow-sticker hover:shadow-sticker-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-center">See My Work</Link>
            <a href="mailto:cami.jb.krugel@gmail.com" className="px-8 py-4 bg-lavender text-off-black font-display text-xl rounded-full border-2 border-off-black shadow-sticker hover:shadow-sticker-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2"><Mail size={20} /> Contact Me</a>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectsPage = () => {
  return (
    <section className="pt-32 pb-24 min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-16">
          <div className="bg-lavender border-2 border-off-black px-6 py-2 shadow-sticker transform -rotate-1 inline-block rounded-lg">
             <h2 className="font-display text-4xl text-off-black">Selected Work</h2>
          </div>
          <p className="font-body text-gray-600 max-w-xl text-lg">
            A collection of some of my favorite projects!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {PROJECTS.map((project, index) => (
            <div 
              key={project.id}
              className={`group relative bg-white border-2 border-off-black shadow-sticker rounded-2xl p-8 hover:-translate-y-2 hover:shadow-sticker-hover transition-all duration-300 ${index % 2 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0`}
            >
              <div className="absolute -top-4 left-8 bg-white border-2 border-off-black px-4 py-1 rounded-lg shadow-[2px_2px_0px_0px_#111] font-display text-sm tracking-wide text-lavender-dark">
                {project.category}
              </div>

              <h3 className="font-display text-3xl mb-4 mt-2">{project.title}</h3>
              
              <p className="font-body text-gray-700 leading-relaxed mb-6 border-l-4 border-lavender pl-4">
                {project.description}
              </p>

              {/* Special Terminal Rendering for Rust Projects */}
              {project.isTerminal && (
                <TerminalWindow title={project.title}>
                  <pre className="font-mono text-xs md:text-sm leading-tight text-white/90 whitespace-pre-wrap">
                    Compiling kakuro v0.1.0... <br/>
                    Finished release [optimized] target(s)<br/>
                    Running `target/release/kakuro`<br/>
                    <br/>
                    <span className="text-purple-400">Welcome to Kakuro</span>
                    <br/>
                    {project.asciiArt}
                  </pre>
                </TerminalWindow>
              )}

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map(t => (
                  <span key={t} className="px-3 py-1 bg-gray-50 border border-off-black rounded-md text-xs font-bold uppercase tracking-wider text-gray-600">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 border-t-2 border-dashed border-gray-200 pt-6">
                {project.links.code && project.links.code !== "#" && (
                  <a href={project.links.code} className="flex items-center gap-2 font-bold text-gray-500 hover:text-off-black transition-colors">
                    <Github size={18} /> View Source
                  </a>
                )}
                {project.links.demo && project.links.demo !== "#" && (
                  <a href={project.links.demo} className="flex items-center gap-2 font-bold text-gray-500 hover:text-off-black transition-colors">
                    <Link2 size={18} /> View Project
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white text-off-black selection:bg-lavender selection:text-off-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
        </Routes>
      </div>
    </Router>
  );
}