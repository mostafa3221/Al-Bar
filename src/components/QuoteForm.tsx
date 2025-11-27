
import { useState } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';

const QuoteForm = () => {
  const { t, locale, dir } = useLocale();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    product: '',
    quantity: '',
    specifications: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending of form data
    setTimeout(() => {
      toast({
        title: locale === 'ar' ? 'تم إرسال طلب العرض بنجاح' : 'Quote request sent successfully',
        description: locale === 'ar' ? 'سنتواصل معك قريباً بخصوص طلبك' : 'We will contact you soon regarding your request',
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        product: '',
        quantity: '',
        specifications: '',
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const productOptions = [
    { value: 'manhole-covers', label: locale === 'ar' ? 'أغطية الصرف الصحي' : 'Manhole Covers' },
    { value: 'rain-drains', label: locale === 'ar' ? 'صفايات الأمطار' : 'Rain Drains' },
    { value: 'gas-station-grilles', label: locale === 'ar' ? 'جريلات محطات البنزين' : 'Gas Station Grilles' },
    { value: 'custom', label: locale === 'ar' ? 'منتج مخصص' : 'Custom Product' },
  ];

  return (
    <section id="quote" className="py-20 relative overflow-hidden bg-brand-blue/5">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-40 right-10 w-64 h-64 rounded-full bg-brand-gold/10 blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-brand-blue/10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 text-sm rounded-full bg-brand-gold/10 text-brand-gold font-medium">
            {locale === 'ar' ? 'احصل على عرض سعر' : 'Get a Quote'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            {t('quote.title')}
          </h2>
          <p className="text-muted-foreground">
            {t('quote.subtitle')}
          </p>
        </div>

        {/* Quote Form */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 glass-card hover:scale-105  transition-transform ">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className={cn(
                    "block text-sm font-medium mb-2",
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
                  <label htmlFor="company" className={cn(
                    "block text-sm font-medium mb-2",
          dir === 'rtl' ? 'text-right pr-2' : 'text-left pl-2'
                  )}>
                    {locale === 'ar' ? 'الشركة / المؤسسة' : 'Company / Organization'}
                  </label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full rounded-lg border-brand-blue/20 focus:border-brand-blue focus:ring-brand-blue/20"
                    dir={dir}
                  />
                </div>
                
                <div>
                  <label htmlFor="product" className={cn(
                    "block text-sm font-medium mb-2",
          dir === 'rtl' ? 'text-right pr-2' : 'text-left pl-2'
                  )}>
                    {t('quote.product')}
                  </label>
                  <Select
                    value={formData.product}
                    onValueChange={(value) => handleSelectChange('product', value)}
                  >
                    <SelectTrigger className="w-full rounded-lg border-brand-blue/20 focus:border-brand-blue focus:ring-brand-blue/20">
                      <SelectValue placeholder={locale === 'ar' ? 'اختر نوع المنتج' : 'Select product type'} />
                    </SelectTrigger>
                    <SelectContent>
                      {productOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label htmlFor="quantity" className={cn(
                    "block text-sm font-medium mb-2",
          dir === 'rtl' ? 'text-right pr-2' : 'text-left pl-2'
                  )}>
                    {t('quote.quantity')}
                  </label>
                  <Input
                    id="quantity"
                    name="quantity"
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full rounded-lg border-brand-blue/20 focus:border-brand-blue focus:ring-brand-blue/20"
                    dir="ltr"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="specifications" className={cn(
                  "block text-sm font-medium mb-2",
          dir === 'rtl' ? 'text-right pr-2' : 'text-left pl-2'
                )}>
                  {t('quote.specifications')}
                </label>
                <Textarea
                  id="specifications"
                  name="specifications"
                  value={formData.specifications}
                  onChange={handleChange}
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
                  t('quote.submit')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteForm;
