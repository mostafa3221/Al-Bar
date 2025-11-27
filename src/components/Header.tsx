
import { useState, useEffect } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe } from 'lucide-react';

const Header = () => {
  const { t, locale, setLocale, dir } = useLocale();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    // Close mobile menu when route changes
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const toggleLocale = () => {
    setLocale(locale === 'en' ? 'ar' : 'en');
  };

  const navItems = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.products'), path: '/products' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.contact'), path: '/contact' },
    { name: t('nav.gallery'), path: '/gallery' },
  ];

  return (
    <header 
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'
      )}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 rtl:space-x-reverse hover-scale">
            <img 
              src="/lovable-uploads/c170a071-ef8d-4c9e-977f-d8cd6db0674a.png" 
              alt="Al-Bar Industries" 
              className="h-12 w-12 object-contain" 
            />
            <div className={cn("flex flex-col", )}>
              <span className={cn("text-brand-blue font-semibold text-sm md:text-base leading-tight",
                                dir === 'rtl' ? 'text-right pr-2' : 'text-left pl-2'
              )}>
                {locale === 'ar' ? 'البر' : 'Al-Bar'}
              </span>
              <span className={cn("text-brand-dark text-xs md:text-sm leading-tight",
                                dir === 'rtl' ? 'text-right pr-2' : 'text-left pl-2'

              )}>
                {locale === 'ar' ? 'للصناعات المتطورة' : 'Advanced Industries'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center">
            <ul className="flex space-x-8 rtl:space-x-reverse">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link 
                    to={item.path} 
                    className={cn(
                      'story-link text-brand-dark hover:text-brand-blue transition-colors py-2',
                      location.pathname === item.path && 'text-brand-blue font-medium'
                    )}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleLocale} 
              className="hover:bg-brand-light rounded-full"
            >
              <Globe className="h-5 w-5" />
              <span className="ml-2 text-sm font-medium">{locale === 'en' ? 'العربية' : 'English'}</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2 rtl:space-x-reverse">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleLocale} 
              className="hover:bg-brand-light rounded-full"
            >
              <Globe className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="hover:bg-brand-light rounded-full"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={cn(
          'md:hidden fixed inset-0 bg-white/95 backdrop-blur-lg z-40 transition-all duration-300 flex flex-col pt-20',
          mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
      >
        <nav className="container mx-auto px-4 flex-1">
          <ul className="flex flex-col space-y-6 items-center py-8">
            {navItems.map((item) => (
              <li key={item.path} className="w-full text-center">
                <Link 
                  to={item.path} 
                  className={cn(
                    'text-xl font-medium text-brand-dark hover:text-brand-blue transition-colors block py-2',
                    location.pathname === item.path && 'text-brand-blue'
                  )}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
