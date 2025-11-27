
import MainLayout from '@/layouts/MainLayout';
import GallerySection from '@/components/Gallery';
import { useLocale } from '@/hooks/useLocale';

const Gallery = () => {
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
            <span className="inline-block px-4 py-1.5 mb-4 text-sm rounded-full bg-brand-gold/10 text-brand-gold font-medium">
              {locale === 'ar' ? 'معرض الصور' : 'Photo Gallery'}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
              {locale === 'ar' ? 'استكشف منتجاتنا' : 'Explore Our Products'}
            </h1>
            <p className="text-muted-foreground">
              {locale === 'ar' 
                ? 'مجموعة مختارة من صور منتجاتنا ومشاريعنا'
                : 'A curated collection of images showcasing our products and projects'}
            </p>
          </div>
        </div>
      </section>
      
      {/* Full Gallery Section */}
      <GallerySection />
    </MainLayout>
  );
};

export default Gallery;
