import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-0' 
          : 'bg-transparent border-b border-transparent py-2'
      }`}
    >
      <div className="max-w-[80rem] mx-auto px-6 lg:px-20">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="font-['Inter'] tracking-tight hover:text-white transition-colors" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            Creative
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/services" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Services
            </Link>
            <Link to="/about" className="text-sm text-zinc-400 hover:text-white transition-colors">
              About
            </Link>
            <Link to="/pricing" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Pricing
            </Link>
            <Link to="/contact" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Contact
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNavClick('/book-call')}
              className="px-6 py-2 bg-[#ef233c] text-white rounded-none hover:bg-[#d41f35] transition-colors"
              style={{ fontSize: '0.875rem', fontWeight: 500 }}
            >
              Book Call
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button onClick={() => handleNavClick('/services')} className="block w-full text-left text-zinc-400 hover:text-white transition-colors">
              Services
            </button>
            <button onClick={() => handleNavClick('/about')} className="block w-full text-left text-zinc-400 hover:text-white transition-colors">
              About
            </button>
            <button onClick={() => handleNavClick('/pricing')} className="block w-full text-left text-zinc-400 hover:text-white transition-colors">
              Pricing
            </button>
            <button onClick={() => handleNavClick('/contact')} className="block w-full text-left text-zinc-400 hover:text-white transition-colors">
              Contact
            </button>
            <button
              onClick={() => handleNavClick('/book-call')}
              className="w-full px-6 py-3 bg-[#ef233c] text-white rounded-none hover:bg-[#d41f35] transition-colors font-medium"
            >
              Book Call
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}