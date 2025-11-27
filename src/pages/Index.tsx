
import Hero from '@/components/Hero';
import ProductsSection from '@/components/ProductsSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import GallerySection from '@/components/Gallery';
import QuoteForm from '@/components/QuoteForm';
import MainLayout from '@/layouts/MainLayout';

const Index = () => {
  return (
    <MainLayout>
      <Hero />
      <ProductsSection />
      <AboutSection />
      <GallerySection limit={3} />
      <QuoteForm />
      <ContactSection />
    </MainLayout>
  );
};

export default Index;
