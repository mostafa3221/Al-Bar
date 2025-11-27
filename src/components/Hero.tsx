
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const Hero = () => {
  const { t, locale, dir } = useLocale();
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-light to-white/0"></div>
        <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-brand-blue/10 animate-float"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-brand-gold/10 animate-spin-slow"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className={cn("flex flex-col", dir === 'rtl' ? 'lg:order-2' : 'lg:order-1')}>
            <span className="inline-block px-4 py-1.5 mb-6 text-sm rounded-full bg-brand-blue/10 text-brand-blue font-medium animate-fade-in">
              {locale === 'ar' ? 'الجودة والابتكار' : 'Quality & Innovation'}
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-scale-in text-gradient">
              {t('hero.title')}
            </h1>
            
            <h2 className="text-xl md:text-2xl font-medium mb-4 text-brand-blue/80 animate-fade-in">
              {t('hero.subtitle')}
            </h2>
            
            <p className="text-muted-foreground mb-8 max-w-xl animate-fade-in delay-75">
              {t('hero.description')}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                asChild 
                size="lg"
                className="bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full group animate-fade-in delay-150"
              >
                <Link to="/products">
                  {t('hero.cta')}
                  <ArrowIcon className={cn(
                    "ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1",
                    locale === 'ar' && "group-hover:-translate-x-1 mr-2 ml-0"
                  )} />
                </Link>
              </Button>
              
              <Button 
                asChild 
                variant="outline" 
                size="lg"
                className="rounded-full hover:bg-brand-light/50 animate-fade-in delay-200"
              >
                <Link to="/contact">
                  {locale === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </Link>
              </Button>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className={cn(
            "relative flex justify-center items-center overflow-hidden rounded-2xl animate-fade-in delay-300",
            dir === 'rtl' ? 'lg:order-1' : 'lg:order-2'
          )}>
            <div className="aspect-square w-full relative flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/20 to-brand-gold/20 rounded-2xl"></div>
              <div className="rounded-2xl overflow-hidden glass-card p-6 transform hover-scale w-full h-full">
                <img 
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1080&q=80" 
                  alt="Al-Bar Industries" 
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-gold/20 rounded-full blur-xl"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-brand-blue/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
