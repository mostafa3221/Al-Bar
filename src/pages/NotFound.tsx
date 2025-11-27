
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import MainLayout from '@/layouts/MainLayout';

const NotFound = () => {
  const location = useLocation();
  const { locale, dir } = useLocale();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <MainLayout>
      <section className="relative min-h-screen flex items-center justify-center py-20">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-light to-white/0"></div>
          <div className="absolute top-40 right-20 w-80 h-80 rounded-full bg-brand-blue/5 blur-3xl"></div>
          <div className="absolute bottom-40 left-20 w-64 h-64 rounded-full bg-brand-gold/5 blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-xl mx-auto text-center">
            <div className="text-9xl font-bold text-gradient mb-6">404</div>
            
            <h1 className="text-3xl font-bold mb-4 text-brand-blue">
              {locale === 'ar' ? 'عفواً، الصفحة غير موجودة' : 'Oops! Page not found'}
            </h1>
            
            <p className="text-muted-foreground mb-8">
              {locale === 'ar' 
                ? 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها'
                : 'The page you are looking for doesn\'t exist or has been moved'}
            </p>
            
            <Button 
              asChild 
              size="lg"
              className="bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full"
            >
              <Link to="/">
                {locale === 'ar' ? 'العودة إلى الصفحة الرئيسية' : 'Return to Home Page'}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default NotFound;
