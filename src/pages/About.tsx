
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import MainLayout from '@/layouts/MainLayout';

const About = () => {
  const { locale, dir } = useLocale();

  const timelineEvents = [
    {
      year: '2017',
      title: { en: 'Foundation', ar: 'التأسيس' },
      description: { 
        en: 'Al-Bar Industries was established with a vision to revolutionize infrastructure products with advanced GRP materials.',
        ar: 'تأسست البر للصناعات برؤية لإحداث ثورة في منتجات البنية التحتية باستخدام مواد الـ GRP المتطورة.'
      }
    },
    {
      year: '2017',
      title: { en: 'First Production Line', ar: 'خط الإنتاج الأول' },
      description: { 
        en: 'Launched our first production line specializing in BMC manhole covers for municipal projects.',
        ar: 'إطلاق خط الإنتاج الأول المتخصص في أغطية الصرف الصحي المصنعة من الـ BMC للمشاريع البلدية.'
      }
    },
    {
      year: '2018',
      title: { en: 'Expansion', ar: 'التوسع' },
      description: { 
        en: 'Expanded our product range to include rain drains and gas station grilles, serving more infrastructure sectors.',
        ar: 'توسيع نطاق منتجاتنا لتشمل صفايات الأمطار وجريلات محطات البنزين، لخدمة المزيد من قطاعات البنية التحتية.'
      }
    },
    {
      year: '2018',
      title: { en: 'ISO Certification', ar: 'شهادة الآيزو' },
      description: { 
        en: 'Achieved ISO 9001:2015 certification, affirming our commitment to quality management and customer satisfaction.',
        ar: 'حصلنا على شهادة الآيزو 9001:2015، مما يؤكد التزامنا بإدارة الجودة وإرضاء العملاء.'
      }
    },
    {
      year: '2020',
      title: { en: 'Technology Upgrade', ar: 'تحديث التكنولوجيا' },
      description: { 
        en: 'Invested in cutting-edge manufacturing technology to enhance product quality and production efficiency.',
        ar: 'استثمرنا في تكنولوجيا التصنيع المتطورة لتعزيز جودة المنتج وكفاءة الإنتاج.'
      }
    },
    {
      year: '2023',
      title: { en: 'Regional Leader', ar: 'ريادة إقليمية' },
      description: { 
        en: 'Established as a regional leader in GRP manufacturing with distribution networks across the Middle East.',
        ar: 'ترسخت مكانتنا كرائد إقليمي في تصنيع منتجات الـ GRP مع شبكات توزيع في جميع أنحاء الشرق الأوسط.'
      }
    },
  ];

  const values = [
    {
      title: { en: 'Quality', ar: 'الجودة' },
      description: { 
        en: 'We are committed to delivering products that exceed industry standards and customer expectations.',
        ar: 'نحن ملتزمون بتقديم منتجات تتجاوز معايير الصناعة وتوقعات العملاء.'
      }
    },
    {
      title: { en: 'Innovation', ar: 'الابتكار' },
      description: { 
        en: 'We continuously explore new technologies and materials to improve our products and processes.',
        ar: 'نستكشف باستمرار تقنيات ومواد جديدة لتحسين منتجاتنا وعملياتنا.'
      }
    },
    {
      title: { en: 'Reliability', ar: 'الموثوقية' },
      description: { 
        en: 'Our customers can count on the durability and performance of our products in the most demanding environments.',
        ar: 'يمكن لعملائنا الاعتماد على متانة وأداء منتجاتنا في أكثر البيئات تطلبًا.'
      }
    },
    {
      title: { en: 'Sustainability', ar: 'الاستدامة' },
      description: { 
        en: 'We are dedicated to environmentally responsible manufacturing practices and producing sustainable products.',
        ar: 'نحن ملتزمون بممارسات التصنيع المسؤولة بيئيًا وإنتاج منتجات مستدامة.'
      }
    },
  ];

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-light to-white/0"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className={cn(
              dir === 'rtl' ? 'lg:order-2 text-right' : 'lg:order-1 text-left'
            )}>
              <span className="inline-block px-4 py-1.5 mb-4 text-sm rounded-full bg-brand-blue/10 text-brand-blue font-medium">
                {locale === 'ar' ? 'من نحن' : 'About Us'}
              </span>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
                {locale === 'ar' ? 'قصة البر للصناعات' : 'The Al-Bar Story'}
              </h1>
              
              <p className="text-xl font-medium mb-6 text-brand-blue/80">
                {locale === 'ar' 
                  ? 'رحلتنا في تقديم حلول مبتكرة للبنية التحتية'
                  : 'Our journey in providing innovative infrastructure solutions'}
              </p>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {locale === 'ar' 
                  ? 'تأسست البر للصناعات المتطورة بهدف تقديم منتجات عالية الجودة للبنية التحتية باستخدام مواد مركبة متطورة. على مر السنين، تطورنا لنصبح رائدًا إقليميًا في تصنيع منتجات البلاستيك المقوى بالألياف الزجاجية (GRP) مع التركيز بشكل خاص على أغطية الصرف الصحي وصفايات الأمطار وجريلات محطات البنزين.'
                  : 'Al-Bar Advanced Industries was founded with the goal of providing high-quality infrastructure products using advanced composite materials. Over the years, we have evolved to become a regional leader in manufacturing Glass Reinforced Plastic (GRP) products with a particular focus on manhole covers, rain drains, and gas station grilles.'}
              </p>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {locale === 'ar' 
                  ? 'يقع مصنعنا الحديث في مدينة العاشر من رمضان، مصر، حيث نمزج بين أحدث التقنيات والخبرة المتميزة لإنتاج منتجات تلبي أعلى المعايير الدولية من حيث الجودة والمتانة والأداء.'
                  : 'Our modern factory is located in 10th of Ramadan City , ُEgypt, where we combine the latest technologies and exceptional expertise to produce products that meet the highest international standards in terms of quality, durability, and performance.'}
              </p>
            </div>
            
            {/* Image */}
            <div className={cn(
              "relative", 
              dir === 'rtl' ? 'lg:order-1' : 'lg:order-2'
            )}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover-scale">
                <div className="aspect-[4/3]">
                  <img 
                    src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" 
                    alt="Al-Bar Factory" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-gold/20 rounded-full blur-xl"></div>
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-brand-blue/20 rounded-full blur-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 bg-brand-blue/5 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm rounded-full bg-brand-gold/10 text-brand-gold font-medium">
              {locale === 'ar' ? 'قيمنا' : 'Our Values'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
              {locale === 'ar' ? 'ما يميزنا' : 'What Defines Us'}
            </h2>
            <p className="text-muted-foreground">
              {locale === 'ar' 
                ? 'القيم التي تقود عملنا وتشكل ثقافتنا'
                : 'The values that drive our work and shape our culture'}
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg glass-card transform hover-scale">
                <h3 className="text-2xl font-bold mb-4 text-brand-blue">
                  {value.title[locale as 'en' | 'ar']}
                </h3>
                <p className="text-muted-foreground">
                  {value.description[locale as 'en' | 'ar']}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm rounded-full bg-brand-blue/10 text-brand-blue font-medium">
              {locale === 'ar' ? 'تاريخنا' : 'Our Timeline'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
              {locale === 'ar' ? 'رحلة النمو والتطور' : 'Our Journey of Growth'}
            </h2>
            <p className="text-muted-foreground">
              {locale === 'ar' 
                ? 'المحطات الرئيسية في مسيرتنا'
                : 'Key milestones in our journey'}
            </p>
          </div>

          {/* Timeline */}
          <div className={cn(
            "relative",
            dir === 'rtl' ? 'before:right-1/2' : 'before:left-1/2',
            "before:absolute before:h-full before:w-0.5 before:-translate-x-1/2 before:bg-brand-blue/20"
          )}>
            {timelineEvents.map((event, index) => (
              <div key={index} className={cn(
                "relative flex items-center mb-12 last:mb-0",
                index % 2 === 0 
                  ? (dir === 'rtl' ? 'flex-row-reverse' : 'flex-row') 
                  : (dir === 'rtl' ? 'flex-row' : 'flex-row-reverse')
              )}>
                {/* Timeline Circle */}
                <div className="absolute left-1/2 w-5 h-5 bg-brand-blue rounded-full -translate-x-1/2 z-10"></div>
                
                {/* Content */}
                <div className={cn(
                  "w-5/12 px-4",
                  (index % 2 === 0 && dir === 'ltr') || (index % 2 !== 0 && dir === 'rtl') 
                    ? 'text-right' 
                    : 'text-left'
                )}>
                  <span className="inline-block px-4 py-1 mb-2 text-sm rounded-full bg-brand-gold/10 text-brand-gold font-medium">
                    {event.year}
                  </span>
                  <h3 className="text-xl font-bold mb-2 text-brand-blue">
                    {event.title[locale as 'en' | 'ar']}
                  </h3>
                  <p className="text-muted-foreground">
                    {event.description[locale as 'en' | 'ar']}
                  </p>
                </div>
                
                {/* Empty space for opposite side */}
                <div className="w-5/12 px-4"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-brand-blue/5 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm rounded-full bg-brand-gold/10 text-brand-gold font-medium">
              {locale === 'ar' ? 'فريقنا' : 'Our Team'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
              {locale === 'ar' ? 'قيادة متميزة' : 'Leadership Team'}
            </h2>
            <p className="text-muted-foreground">
              {locale === 'ar' 
                ? 'الخبراء وراء نجاحنا'
                : 'The experts behind our success'}
            </p>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: { en: 'Mohammed Al-Harbi', ar: 'محمد الحربي' },
                position: { en: 'Chief Executive Officer', ar: 'الرئيس التنفيذي' },
                image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
              },
              {
                name: { en: 'Ahmed Al-Saud', ar: 'أحمد السعود' },
                position: { en: 'Technical Director', ar: 'المدير التقني' },
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
              },
              {
                name: { en: 'Fatima Al-Zahrani', ar: 'فاطمة الزهراني' },
                position: { en: 'Operations Manager', ar: 'مدير العمليات' },
                image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
              },
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg glass-card transform hover-scale">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name[locale as 'en' | 'ar']} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-2 text-brand-blue">
                    {member.name[locale as 'en' | 'ar']}
                  </h3>
                  <p className="text-muted-foreground">
                    {member.position[locale as 'en' | 'ar']}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default About;
