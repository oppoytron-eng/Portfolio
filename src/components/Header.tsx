import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CONTACT_INFO } from '../constants';

export default function Header() {
  const navItems = [
    { name: 'About Me', hash: '#about' },
    { name: 'Works', hash: '#works' },
    { name: 'Contact', hash: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1.6, duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-40 px-8 py-6 mix-blend-difference"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="w-1/3 text-[10px] font-mono tracking-widest text-white/50 uppercase hidden md:block">
          Portfolio — 2026
        </div>
        
        <div className="w-full md:w-1/3 text-center">
          <Link to="/" className="text-xs font-mono tracking-widest hover:text-white/70 transition-colors">
            {CONTACT_INFO.email}
          </Link>
        </div>
        
        <nav className="w-1/3 hidden md:flex justify-end gap-8">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={`/${item.hash}`} 
              className="text-xs font-mono tracking-widest hover:text-white/70 transition-colors uppercase"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}

