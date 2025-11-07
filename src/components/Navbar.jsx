import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '#hero' },
    { name: 'About', path: '#about' },
    { name: 'Skills', path: '#skills' },
    { name: 'Projects', path: '#projects' },
    { name: 'Contact', path: '#contact' },
  ];

  const scrollToSection = (e, path) => {
    e.preventDefault();
    const element = document.querySelector(path);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="bg-black/20 backdrop-blur-xl shadow-lg sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <a 
              href="#hero" 
              onClick={(e) => scrollToSection(e, '#hero')}
              className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 text-transparent bg-clip-text hover:scale-105 transition-transform duration-300"
            >
              Emil Baiju 
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => scrollToSection(e, link.path)}
                className="px-4 py-2 text-white/90 hover:text-cyan-400 rounded-lg hover:bg-white/10 transition-all duration-200 font-medium"
              >
                {link.name}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download
              className="ml-2 px-6 py-2 bg-[#1e3a5f] border-2 border-cyan-400/50 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-cyan-500/50 hover:border-cyan-400 transition-all duration-300 transform hover:scale-105"
            >
              Download CV
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-white/90 hover:text-cyan-400 hover:bg-white/10 transition-all duration-200"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden animate-fade-in-up">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/30 backdrop-blur-xl border-t border-white/10">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => scrollToSection(e, link.path)}
                className="block px-4 py-3 rounded-lg text-base font-medium text-white/90 hover:text-cyan-400 hover:bg-white/10 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download
              className="block mx-2 mt-2 px-4 py-3 text-center rounded-full text-base font-semibold bg-[#1e3a5f] border-2 border-cyan-400/50 text-white hover:shadow-lg hover:shadow-cyan-500/50 hover:border-cyan-400 transition-all duration-300"
            >
              Download CV
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
