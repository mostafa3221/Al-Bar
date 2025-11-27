import { useState } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

// Sample gallery images
const galleryImages = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    alt: 'Manhole Cover',
    category: 'manhole'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1590496793929-36417d3117de?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    alt: 'Rain Drain',
    category: 'drain'
  },
  {
    id: 3,
    url: 'https://tse2.mm.bing.net/th/id/OIP.lNb6Xf9M3P8i-a0WN6JmGgHaEc?rs=1&pid=ImgDetMain&o=7&rm=3',
    alt: 'Gas Station Grille',
    category: 'grille'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    alt: 'Production Process',
    category: 'factory'
  },
  {
    id: 5,
    url: 'https://www.fatakat-a.com/wp-content/uploads/DPemdb0VoAA46zA.jpg',
    alt: 'Installation',
    category: 'installation'
  },
  {
    id: 6,
    url: 'https://tse2.mm.bing.net/th/id/OIP.XFF-d3URIuxAeXrnW_kECAHaHa?w=500&h=500&rs=1&pid=ImgDetMain&o=7&rm=3',
    alt: 'Quality Control',
    category: 'quality'
  }
];

interface GallerySectionProps {
  limit?: number;
}

const GallerySection = ({ limit }: GallerySectionProps) => {
  const { t, locale, dir } = useLocale();
  const [activeImage, setActiveImage] = useState<string | null>(null);
  
  // Filter images if limit is provided
  const displayImages = limit ? galleryImages.slice(0, limit) : galleryImages;

  return (
    <section id="gallery" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white to-brand-light/20"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 text-sm rounded-full bg-brand-blue/10 text-brand-blue font-medium">
            {locale === 'ar' ? 'معرض الصور' : 'Our Gallery'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            {t('gallery.title')}
          </h2>
          <p className="text-muted-foreground">
            {t('gallery.subtitle')}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayImages.map((image) => (
            <Dialog key={image.id}>
              <DialogTrigger asChild>
                <div 
                  className="cursor-pointer overflow-hidden rounded-xl shadow-md hover-scale group"
                  onClick={() => setActiveImage(image.url)}
                >
                  <div className="relative aspect-[4/3]">
                    <img 
                      src={image.url} 
                      alt={image.alt} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-brand-blue/0 group-hover:bg-brand-blue/20 transition-all duration-300"></div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[900px] p-0 bg-transparent border-none">
                <div className="relative">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full z-10"
                    onClick={() => setActiveImage(null)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                  <img 
                    src={image.url} 
                    alt={image.alt} 
                    className="w-full h-full object-contain rounded-lg max-h-[80vh]"
                  />
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        {/* View More Button (only show if limit is provided) */}
        {limit && (
          <div className="text-center mt-12">
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              className="rounded-full border-brand-blue text-brand-blue hover:bg-brand-blue/10"
            >
              <a href="/gallery">
                {locale === 'ar' ? 'عرض المزيد من الصور' : 'View More Photos'}
              </a>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;
