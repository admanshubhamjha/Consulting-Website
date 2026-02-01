
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Linkedin, Twitter, Mail, ExternalLink, ChevronRight, TrendingUp, BarChart, Users, Zap } from 'lucide-react';
import Home from './pages/Home';
import Services from './pages/Services';
import Experience from './pages/Experience';
import BlogIndex from './pages/BlogIndex';
import BlogPostPage from './pages/BlogPost';
import Contact from './pages/Contact';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Experience', path: '/experience' },
    { name: 'Growth Insights', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-lg flex items-center justify-center font-bold text-white text-xl">
                SJ
              </div>
              <span className="text-xl font-bold tracking-tight text-white hidden sm:block">Shubham Jha</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-emerald-500 ${
                  location.pathname === link.path ? 'text-emerald-500' : 'text-slate-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-5 py-2.5 rounded-full font-semibold text-sm transition-all"
            >
              Consult Now
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-400 hover:text-white"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block text-lg font-medium text-slate-300 hover:text-emerald-500"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-5 py-3 rounded-xl font-bold transition-all"
          >
            Get a Free Audit
          </Link>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-slate-950 border-t border-slate-800 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-sky-500 rounded flex items-center justify-center font-bold text-white text-sm">
              SJ
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Shubham Jha</span>
          </div>
          <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
            High-performance marketing consultant for B2B SaaS and D2C brands. Specialist in ABM, demand generation, and scaling media spend with ROI accountability.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-emerald-500 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-emerald-500 transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-emerald-500 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><Link to="/services" className="hover:text-emerald-500 transition-colors">Services</Link></li>
            <li><Link to="/experience" className="hover:text-emerald-500 transition-colors">Case Studies</Link></li>
            <li><Link to="/blog" className="hover:text-emerald-500 transition-colors">Growth Blog</Link></li>
            <li><Link to="/contact" className="hover:text-emerald-500 transition-colors">Free Audit</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Expertise</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li>B2B Demand Gen</li>
            <li>D2C Omnichannel</li>
            <li>ABM Strategy</li>
            <li>Paid Media Scaling</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-900 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
        <p>© 2024 Shubham Jha. All rights reserved.</p>
        <p className="mt-4 md:mt-0">Built for high-performance marketing.</p>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
