
import { useState } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import MainLayout from '@/layouts/MainLayout';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import QuoteForm from '@/components/QuoteForm';

// Sample products data
const productCategories = [
  {
    id: 'manhole-covers',
    title: {
      en: 'Manhole Covers',
      ar: 'أغطية الصرف الصحي',
    },
    description: {
      en: 'Our BMC manhole covers are engineered for durability and high performance in various environments. Available in different sizes and load capacities for both main roads and residential areas.',
      ar: 'أغطية الصرف الصحي المصنعة من الـ BMC مصممة للمتانة والأداء العالي في مختلف البيئات. متوفرة بمقاسات وقدرات تحمل مختلفة للطرق الرئيسية والمناطق السكنية.',
    },
    products: [
      {
        id: 1,
        name: { en: 'Heavy Duty Manhole Cover', ar: 'غطاء صرف صحي للأحمال الثقيلة' },
        specifications: { en: 'Size: 600mm, Load: 40 tons', ar: 'المقاس: 600 مم، الحمل: 40 طن' },
        image: 'https://cdna1.yellowpages.com.eg/uploads/contract-services/english/2023/46/eagle-for-grp-industries-photo_694232_2023_wa_03_25654.jpg?6',
      },
      {
        id: 2,
        name: { en: 'Medium Duty Manhole Cover', ar: 'غطاء صرف صحي للأحمال المتوسطة' },
        specifications: { en: 'Size: 600mm, Load: 25 tons', ar: 'المقاس: 600 مم، الحمل: 25 طن' },
        image: 'https://img.alicdn.com/imgextra/i1/6000000003935/O1CN01eaHAZt1ewH9JT1yyb_!!6000000003935-0-tbvideo.jpg',
      },
      {
        id: 3,
        name: { en: 'Light Duty Manhole Cover', ar: 'غطاء صرف صحي للأحمال الخفيفة' },
        specifications: { en: 'Size: 600mm, Load: 12.5 tons', ar: 'المقاس: 600 مم، الحمل: 12.5 طن' },
        image: 'https://cdna1.yellowpages.com.eg/uploads/contract-services/english/2023/33/SO4741~1_19451.jpg?6',
      },
    ],
  },
  {
    id: 'rain-drains',
    title: {
      en: 'Rain Drains',
      ar: 'صفايات الأمطار',
    },
    description: {
      en: 'Our rain drains are designed to efficiently channel rainwater away from surfaces. They are corrosion-resistant and built to withstand harsh weather conditions.',
      ar: 'صفايات الأمطار لدينا مصممة لتصريف مياه الأمطار بكفاءة. وهي مقاومة للتآكل ومصممة لتحمل الظروف الجوية القاسية.',
    },
    products: [
      {
        id: 4,
        name: { en: 'Square Grate Rain Drain', ar: 'صفاية أمطار مربعة الشكل' },
        specifications: { en: 'Size: 300mm x 300mm', ar: 'المقاس: 300 مم × 300 مم' },
        image: 'https://image.made-in-china.com/2f0j00GzToNASKrucB/Heavy-Duty-Water-Proof-Best-Price-Fiberglass-Square-Manhole-Cover-Rain-Grating.jpg',
      },
      {
        id: 5,
        name: { en: 'Linear Rain Drain', ar: 'صفاية أمطار خطية' },
        specifications: { en: 'Size: 100mm x 1000mm', ar: 'المقاس: 100 مم × 1000 مم' },
        image: 'https://tse2.mm.bing.net/th/id/OIP.x5vOisy209mSKnKDYW52FwHaHb?rs=1&pid=ImgDetMain&o=7&rm=3',
      },
    ],
  },
  {
    id: 'gas-station-grilles',
    title: {
      en: 'Gas Station Grilles',
      ar: 'جريلات محطات البنزين',
    },
    description: {
      en: 'Our gas station grilles are specially designed for fuel station environments. They feature anti-slip surfaces and are resistant to fuel and chemical spills.',
      ar: 'جريلات محطات البنزين لدينا مصممة خصيصًا لبيئات محطات الوقود. تتميز بأسطح مانعة للانزلاق ومقاومة لتسرب الوقود والمواد الكيميائية.',
    },
    products: [
      {
        id: 6,
        name: { en: 'Heavy Duty Gas Station Grille', ar: 'جريل محطة بنزين للأحمال الثقيلة' },
        specifications: { en: 'Size: 750mm x 750mm, Load: 40 tons', ar: 'المقاس: 750 مم × 750 مم، الحمل: 40 طن' },
        image: 'https://tse2.mm.bing.net/th/id/OIP.lNb6Xf9M3P8i-a0WN6JmGgHaEc?rs=1&pid=ImgDetMain&o=7&rm=3',
      },
    ],
  },
];

const Products = () => {
  const { locale, dir } = useLocale();
  const [activeTab, setActiveTab] = useState('manhole-covers');

  return (
    <MainLayout>
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-light to-white/0"></div>
          <div className="absolute top-40 right-10 w-80 h-80 rounded-full bg-brand-blue/5 blur-2xl"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          {/* Page Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm rounded-full bg-brand-gold/10 text-brand-gold font-medium">
              {locale === 'ar' ? 'منتجاتنا' : 'Our Products'}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              {locale === 'ar' ? 'منتجات عالية الجودة' : 'Premium Quality Products'}
            </h1>
            <p className="text-muted-foreground">
              {locale === 'ar' 
                ? 'استكشف مجموعتنا المتنوعة من منتجات الـ GRP عالية الجودة المصممة لتلبية احتياجات مشاريع البنية التحتية.'
                : 'Explore our diverse range of high-quality GRP products designed to meet the needs of infrastructure projects.'}
            </p>
          </div>

          {/* Product Categories Tabs */}
          <Tabs 
            defaultValue={activeTab} 
            onValueChange={setActiveTab} 
            className="w-full"
          >
            <div className="flex justify-center mb-12">
              <TabsList className="bg-brand-light/50 p-1 rounded-full">
                {productCategories.map((category) => (
                  <TabsTrigger 
                    key={category.id} 
                    value={category.id}
                    className="rounded-full px-6 py-2 data-[state=active]:bg-brand-blue data-[state=active]:text-white"
                  >
                    {category.title[locale as 'en' | 'ar']}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {productCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="animate-fade-in">
                <div className="mb-12">
                  <h2 className="text-3xl font-bold mb-4 text-brand-blue">
                    {category.title[locale as 'en' | 'ar']}
                  </h2>
                  <p className="text-muted-foreground mb-8 max-w-4xl">
                    {category.description[locale as 'en' | 'ar']}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                  {category.products.map((product) => (
                    <div key={product.id} className="group">
                      <div className="bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl glass-card ">
                        <div className="aspect-[4/3] overflow-hidden">
                          <img 
                            src={product.image} 
                            alt={product.name[locale as 'en' | 'ar']} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        <div className={cn("p-6", dir === 'rtl' ? 'text-right' : 'text-left')}>
                          <h3 className="text-xl font-semibold mb-3 text-brand-blue">
                            {product.name[locale as 'en' | 'ar']}
                          </h3>
                          <p className="text-muted-foreground mb-4">
                            {product.specifications[locale as 'en' | 'ar']}
                          </p>
                          <Button 
                            variant="outline" 
                            className="w-full border-brand-blue text-brand-blue hover:bg-brand-blue/10 rounded-full"
                          >
                            {locale === 'ar' ? 'طلب عرض سعر' : 'Request Quote'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
      
      {/* Quote Form Section */}
      <QuoteForm />
    </MainLayout>
  );
};

export default Products;
