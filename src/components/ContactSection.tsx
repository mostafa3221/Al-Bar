
import { useState } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Mail, Phone, Globe } from 'lucide-react';

const ContactSection = () => {
  const { t, locale, dir } = useLocale();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending of form data
    setTimeout(() => {
      toast({
        title: locale === 'ar' ? 'تم الإرسال بنجاح' : 'Message sent successfully',
        description: locale === 'ar' ? 'سنتواصل معك قريباً' : 'We will get back to you soon',
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: locale === 'ar' ? 'البريد الإلكتروني' : 'Email',
      value: 'info@Al-Bar.com',
    },
    {
      icon: Phone,
      title: locale === 'ar' ? 'الهاتف' : 'Phone',
      value: '+966 12 345 6789',
    },
    {
      icon: Globe,
      title: locale === 'ar' ? 'الموقع' : 'Website',
      value: 'www.Al-Bar.com',
    },
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white to-brand-light/30"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 text-sm rounded-full bg-brand-blue/10 text-brand-blue font-medium">
            {locale === 'ar' ? 'تواصل معنا' : 'Get In Touch'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            {t('contact.title')}
          </h2>
          <p className="text-muted-foreground">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className={cn(
            "bg-white rounded-2xl shadow-lg p-8 glass-card hover:scale-110 hover:shadow-2xl transition-transform ",
            dir === 'rtl' ? 'lg:order-2' : 'lg:order-1'
          )}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className={cn(
                  "block text-sm font-medium mb-2 ",
                  dir === 'rtl' ? 'text-right pr-2' : 'text-left pl-2'
                )}>
                  {t('contact.name')}
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border-brand-blue/20 focus:border-brand-blue focus:ring-brand-blue/20"
                  dir={dir}
                />
              </div>
              
              <div>
                <label htmlFor="email" className={cn(
                  "block text-sm font-medium mb-2",
                  dir === 'rtl' ? 'text-right pr-2' : 'text-left pl-2'
                )}>
                  {t('contact.email')}
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border-brand-blue/20 focus:border-brand-blue focus:ring-brand-blue/20"
                  dir="ltr"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className={cn(
                  "block text-sm font-medium mb-2",
                  dir === 'rtl' ? 'text-right pr-2' : 'text-left pl-2'
                )}>
                  {t('contact.phone')}
                </label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border-brand-blue/20 focus:border-brand-blue focus:ring-brand-blue/20"
                  dir="ltr"
                />
              </div>
              
              <div>
                <label htmlFor="message" className={cn(
                  "block text-sm font-medium mb-2",
                  dir === 'rtl' ? 'text-right pr-2' : 'text-left pl-2'
                )}>
                  {t('contact.message')}
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full rounded-lg border-brand-blue/20 focus:border-brand-blue focus:ring-brand-blue/20"
                  dir={dir}
                />
              </div>
              
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full"
              >
                {isSubmitting ? 
                  (locale === 'ar' ? 'جاري الإرسال...' : 'Sending...') : 
                  t('contact.submit')}
              </Button>
            </form>
          </div>
          
          {/* Contact Information */}
          <div className={cn(
            "flex flex-col justify-center",
            dir === 'rtl' ? 'lg:order-1 text-right' : 'lg:order-2 text-left'
          )}>
            <h3 className="text-2xl font-bold mb-8 text-brand-blue">
              {locale === 'ar' ? 'معلومات التواصل' : 'Contact Information'}
            </h3>
            
            <div className="space-y-8">
              {contactInfo.map((info, index) => (
                <div key={index} className={cn("flex items-center", dir === 'rtl' ? 'flex-row-reverse' : 'flex-row')}>
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center">
                      <info.icon className="h-5 w-5 text-brand-blue" />
                    </div>
                  </div>
                  <div className={cn("ml-4", dir === 'rtl' ? 'mr-4 ' : '')}>
                    <p className="text-sm text-muted-foreground">{info.title}</p>
                    <p className="text-lg font-medium">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map or Location Image */}
            <div className="mt-8 rounded-xl overflow-hidden shadow-lg hover:scale-110 transition-transform">
              <img 
                src="https://tse1.mm.bing.net/th/id/OIP.hmbpIXsxw7kOl2nJTnydfAHaFF?rs=1&pid=ImgDetMain&o=7&rm=3" 
                alt="Location Map" 
                className="w-full h-48 object-cover "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
