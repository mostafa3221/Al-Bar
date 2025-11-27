
import MainLayout from '@/layouts/MainLayout';
import ContactSection from '@/components/ContactSection';
import { useLocale } from '@/hooks/useLocale';

const Contact = () => {
  const { locale } = useLocale();

  return (
    <MainLayout>
      <section className="pt-32 pb-12 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-light to-white/0"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          {/* Page Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm rounded-full bg-brand-blue/10 text-brand-blue font-medium">
              {locale === 'ar' ? 'تواصل معنا' : 'Get In Touch'}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
              {locale === 'ar' ? 'نحن هنا لمساعدتك' : 'We Are Here To Help'}
            </h1>
            <p className="text-muted-foreground">
              {locale === 'ar' 
                ? 'تواصل معنا للاستفسارات وطلبات المنتجات والمعلومات'
                : 'Contact us for inquiries, product orders, and information'}
            </p>
          </div>
        </div>
      </section>
      
      {/* Contact Form Section */}
      <ContactSection />

      {/* Map Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-white rounded-xl overflow-hidden shadow-lg glass-card p-4">
            <div className="aspect-[21/9] rounded-lg overflow-hidden">
              <img 
                src="https://tse1.mm.bing.net/th/id/OIP.hmbpIXsxw7kOl2nJTnydfAHaFF?rs=1&pid=ImgDetMain&o=7&rm=3" 
                alt="Location Map" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <h2 className="text-2xl font-bold mb-2 text-brand-blue">
              {locale === 'ar' ? 'موقعنا' : 'Our Location'}
            </h2>
            <p className="text-muted-foreground">
              {locale === 'ar' 
                ? 'المنطقة الصناعية، جدة، المملكة العربية السعودية'
                : 'Industrial Area, Jeddah, Saudi Arabia'}
            </p>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Contact;
