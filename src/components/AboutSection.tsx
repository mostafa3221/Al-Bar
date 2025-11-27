
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const AboutSection = () => {
  const { t, locale, dir } = useLocale();
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-brand-light/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className={cn(
            "relative", 
            dir === 'rtl' ? 'lg:order-2' : 'lg:order-1'
          )}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover-scale">
              <div className="aspect-square">
                <img
                  src="https://tse2.mm.bing.net/th/id/OIP.MbLeTZVrSnfDqEfu5qjq9QHaEH?rs=1&pid=ImgDetMain&o=7&rm=3" 
                  alt="Al-Bar Factory"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-gold/30 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-brand-blue/20 rounded-full blur-xl"></div>
            </div>
            
            {/* Stats card */}
            <div className="absolute -bottom-8 md:-bottom-10 -right-8 md:-right-10 bg-white rounded-xl shadow-xl p-6 glass-card">
              <div className="grid grid-cols-2 gap-4">
                <div className={cn("text-center", dir === 'rtl' ? 'order-2' : 'order-1')}>
                  <p className="text-3xl font-bold text-brand-blue">10+</p>
                  <p className="text-sm text-muted-foreground">
                    {locale === 'ar' ? 'سنوات خبرة' : 'Years Experience'}
                  </p>
                </div>
                <div className={cn("text-center", dir === 'rtl' ? 'order-1' : 'order-2')}>
                  <p className="text-3xl font-bold gold-gradient">50+</p>
                  <p className="text-sm text-muted-foreground">
                    {locale === 'ar' ? 'مشاريع منجزة' : 'Projects Completed'}
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className={cn(
            dir === 'rtl' ? 'lg:order-1 text-right' : 'lg:order-2 text-left'
          )}>
            <span className="inline-block px-4 py-1.5 mb-4 text-sm rounded-full bg-brand-blue/10 text-brand-blue font-medium">
              {locale === 'ar' ? 'من نحن' : 'About Us'}
            </span>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
              {t('about.title')}
            </h2>
            
            <h3 className="text-xl font-medium mb-6 text-brand-blue/80">
              {t('about.subtitle')}
            </h3>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              {t('about.description')}
            </p>
            
            {/* Feature list */}
            <ul className={cn(
              "space-y-3 mb-8", 
              dir === 'rtl' ? 'pr-6' : 'pl-6'
            )}>
              {[
                locale === 'ar' ? 'أحدث التقنيات في الصناعة' : 'Cutting-edge manufacturing technology',
                locale === 'ar' ? 'منتجات عالية الجودة ومتينة' : 'High-quality durable products',
                locale === 'ar' ? 'متوافقة مع المعايير العالمية' : 'Compliance with international standards',
                locale === 'ar' ? 'خدمة عملاء متميزة' : 'Exceptional customer service'
              ].map((feature, index) => (
                <li key={index} className="relative">
                  <div className={cn(
                    "absolute w-2 h-2 bg-brand-blue rounded-full top-2",
                    dir === 'rtl' ? 'right-[-1.5rem]' : 'left-[-1.5rem]'
                  )}></div>
                  {feature}
                </li>
              ))}
            </ul>
            
            <Button 
              asChild 
              size="lg"
              className="bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full"
            >
              <Link to="/about">
                {t('about.learnMore')}
                <ArrowIcon className={cn(
                  "ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1",
                  locale === 'ar' && "group-hover:-translate-x-1 mr-2 ml-0"
                )} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
