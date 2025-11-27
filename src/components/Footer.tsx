
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { Mail, Phone, Globe } from 'lucide-react';

const Footer = () => {
  const { t, locale, dir } = useLocale();
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: locale === 'ar' ? 'روابط سريعة' : 'Quick Links',
      links: [
        { name: t('nav.home'), path: '/' },
        { name: t('nav.products'), path: '/products' },
        { name: t('nav.about'), path: '/about' },
        { name: t('nav.contact'), path: '/contact' },
        { name: t('nav.gallery'), path: '/gallery' },
      ],
    },
    {
      title: locale === 'ar' ? 'منتجاتنا' : 'Our Products',
      links: [
        { name: locale === 'ar' ? 'أغطية الصرف الصحي' : 'Manhole Covers', path: '/products#manhole-covers' },
        { name: locale === 'ar' ? 'صفايات الأمطار' : 'Rain Drains', path: '/products#rain-drains' },
        { name: locale === 'ar' ? 'جريلات محطات البنزين' : 'Gas Station Grilles', path: '/products#gas-station-grilles' },
        { name: locale === 'ar' ? 'منتجات خاصة' : 'Custom Products', path: '/products#custom' },
      ],
    },
  ];

  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 w-80 h-80 rounded-full bg-brand-blue/10 blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 rounded-full bg-brand-gold/10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className={cn(dir === 'rtl' ? 'text-right' : 'text-left')}>
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/lovable-uploads/c170a071-ef8d-4c9e-977f-d8cd6db0674a.png" 
                alt="Al-Bar Industries" 
                className="h-12 w-12 object-contain" 
              />
              <div className={cn("flex flex-col", locale === 'ar' ? 'items-end' : 'items-start')}>
                <span className="text-white font-semibold text-lg leading-tight">
                  {locale === 'ar' ? 'البر' : 'Al-Bar'}
                </span>
                <span className="text-brand-gold text-sm leading-tight">
                  {locale === 'ar' ? 'للصناعات المتطورة' : 'Advanced Industries'}
                </span>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6">
              {locale === 'ar' 
                ? 'شركة رائدة في تصنيع منتجات البلاستيك المقوى بالألياف الزجاجية (GRP) في المنطقة.'
                : 'A leading manufacturer of Glass Reinforced Plastic (GRP) products in the region.'}
            </p>
            
            <div className="space-y-4">
              <a href="mailto:info@Al-Bar.com" className={cn(
                "flex items-center text-gray-300 hover:text-white transition-colors",
                dir === 'rtl' ? 'flex-row-reverse' : 'flex-row'
              )}>
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span className={cn("mx-2", dir === 'rtl' ? 'text-right' : 'text-left')}>info@Al-Bar.com</span>
              </a>
              
              <a href="tel:+966123456789" className={cn(
                "flex items-center text-gray-300 hover:text-white transition-colors",
                dir === 'rtl' ? 'flex-row-reverse' : 'flex-row'
              )}>
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span className={cn("mx-2", dir === 'rtl' ? 'text-right' : 'text-left')}>+966 12 345 6789</span>
              </a>
              
              <a href="https://www.Al-Bar.com" target="_blank" rel="noopener noreferrer" className={cn(
                "flex items-center text-gray-300 hover:text-white transition-colors",
                dir === 'rtl' ? 'flex-row-reverse' : 'flex-row'
              )}>
                <Globe className="h-5 w-5 flex-shrink-0" />
                <span className={cn("mx-2", dir === 'rtl' ? 'text-right' : 'text-left')}>www.Al-Bar.com</span>
              </a>
            </div>
          </div>
          
          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <div key={index} className={cn(dir === 'rtl' ? 'text-right' : 'text-left')}>
              <h3 className="text-xl font-semibold mb-6 text-white">{section.title}</h3>
              <ul className="space-y-4">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link 
                      to={link.path} 
                      className="text-gray-300 hover:text-white transition-colors story-link"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          {/* Newsletter / Contact */}
          <div className={cn(dir === 'rtl' ? 'text-right' : 'text-left')}>
            <h3 className="text-xl font-semibold mb-6 text-white">
              {locale === 'ar' ? 'تواصل معنا' : 'Get In Touch'}
            </h3>
            <p className="text-gray-300 mb-6">
              {locale === 'ar' 
                ? 'للاستفسارات والطلبات، يرجى التواصل معنا.'
                : 'For inquiries and orders, please get in touch with us.'}
            </p>
            <Link 
              to="/contact" 
              className="inline-block px-6 py-3 rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white transition-all"
            >
              {locale === 'ar' ? 'تواصل الآن' : 'Contact Now'}
            </Link>
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="mt-16 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} {locale === 'ar' ? 'البر للصناعات المتطورة.' : 'Al-Bar Industries.'} {t('footer.rights')}
            </p>
            
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                {t('footer.privacy')}
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                {t('footer.terms')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
