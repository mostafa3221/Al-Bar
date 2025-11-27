
import { useLocale } from '@/hooks/useLocale';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const products = [
  {
    id: 1,
    category: 'products.category1',
    image: 'https://tse4.mm.bing.net/th/id/OIP.PdJqmi4q3TlqlK74Lc0VlAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
    sizes: ['400mm', '600mm', '800mm', '1000mm'],
    applications: ['Main Roads', 'Residential Areas']
  },
  {
    id: 2,
    category: 'products.category2',
    image: 'https://th.bing.com/th/id/OIP.GCirUbZxqFbqyCQJH0ACqQHaE7?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
    sizes: ['300mm', '450mm', '600mm'],
    applications: ['Urban Areas', 'Parking Lots']
  },
  {
    id: 3,
    category: 'products.category3',
    image: 'https://tse2.mm.bing.net/th/id/OIP.lNb6Xf9M3P8i-a0WN6JmGgHaEc?rs=1&pid=ImgDetMain&o=7&rm=3',
    sizes: ['500mm', '750mm', '1000mm'],
    applications: ['Gas Stations', 'Industrial Facilities']
  }
];

const ProductsSection = () => {
  const { t, locale, dir } = useLocale();
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section id="products" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-40 right-0 w-96 h-96 rounded-full bg-brand-blue/5"></div>
        <div className="absolute bottom-20 left-0 w-80 h-80 rounded-full bg-brand-gold/5"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 text-sm rounded-full bg-brand-gold/10 text-brand-gold font-medium">
            {locale === 'ar' ? 'منتجاتنا المميزه' : 'Our Featured Products'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            {t('products.title')}
          </h2>
          <p className="text-muted-foreground">
            {t('products.subtitle')}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product) => (
            <div key={product.id} className="group">
              <div className="relative overflow-hidden rounded-xl glass-card transition-all duration-300 group-hover:shadow-lg group-hover:scale-110">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={t(product.category)} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className={cn("p-6", dir === 'rtl' ? 'text-right' : 'text-left')}>
                  <h3 className="text-xl font-semibold mb-2 text-brand-blue">
                    {t(product.category)}
                  </h3>
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2 mt-2">
                      {product.sizes.map((size, index) => (
                        <span 
                          key={index} 
                          className="inline-block px-3 py-1 text-xs rounded-full bg-brand-light text-brand-blue"
                        >
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button 
                    asChild 
                    variant="ghost" 
                    className="px-0 hover:bg-transparent hover:text-brand-blue group"
                  >
                    <Link to={`/products#${product.id}`}>
                      <span>{locale === 'ar' ? 'عرض التفاصيل' : 'View Details'}</span>
                      <ArrowIcon className={cn(
                        "ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1",
                        locale === 'ar' && "group-hover:-translate-x-1 mr-1 ml-0"
                      )} />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button 
            asChild 
            variant="outline" 
            size="lg"
            className="rounded-full border-brand-blue text-brand-blue hover:bg-brand-blue/10"
          >
            <Link to="/products" className="inline-flex items-center">
              {t('products.viewAll')}
              <ArrowIcon className={cn(
                "ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1",
                locale === 'ar' && "group-hover:-translate-x-1 mr-2 ml-0"
              )} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
