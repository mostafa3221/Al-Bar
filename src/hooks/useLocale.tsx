
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Locale = 'en' | 'ar';
type Translations = Record<string, Record<Locale, string>>;

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  dir: string;
}

const translations: Translations = {
  'nav.home': {
    en: 'Home',
    ar: 'الرئيسية',
  },
  'nav.products': {
    en: 'Products',
    ar: 'المنتجات',
  },
  'nav.about': {
    en: 'About Us',
    ar: 'من نحن',
  },
  'nav.contact': {
    en: 'Contact',
    ar: 'تواصل معنا',
  },
  'nav.gallery': {
    en: 'Gallery',
    ar: 'معرض الصور',
  },
  'nav.login': {
    en: 'Distributor Login',
    ar: 'تسجيل دخول الموزعين',
  },
  'hero.title': {
    en: 'Al-Bar Industries',
    ar: 'مصنع البر للصناعات المتطورة',
  },
  'hero.subtitle': {
    en: 'Advanced GRP Manufacturing',
    ar: 'صناعات الـ GRP المتطورة',
  },
  'hero.description': {
    en: 'Production of manhole covers manufactured from (BMC) in all sizes and loads for main roads and residential areas - rain drains and grilles for gas stations',
    ar: 'انتاج أغطية الصرف الصحى المصنعة من ( BMC ) بكافة المقاسات والاحمال للطرق الرئيسية والاماكن السكنية - صفايات الأمطار والجريليا الخاصه بمحطات البنزين',
  },
  'hero.cta': {
    en: 'Explore Products',
    ar: 'استكشف المنتجات',
  },
  'products.title': {
    en: 'Our Products',
    ar: 'منتجاتنا',
  },
  'products.subtitle': {
    en: 'Discover our premium GRP solutions',
    ar: 'اكتشف حلولنا المتميزة من الـ GRP',
  },
  'products.category1': {
    en: 'Manhole Covers',
    ar: 'أغطية الصرف الصحي',
  },
  'products.category2': {
    en: 'Rain Drains',
    ar: 'صفايات الأمطار',
  },
  'products.category3': {
    en: 'Gas Station Grilles',
    ar: 'جريلات محطات البنزين',
  },
  'products.viewAll': {
    en: 'View All Products',
    ar: 'عرض جميع المنتجات',
  },
  'about.title': {
    en: 'About Al-Bar',
    ar: 'عن البر',
  },
  'about.subtitle': {
    en: 'Leading GRP manufacturing in the region',
    ar: 'الرائدة في تصنيع الـ GRP في المنطقة',
  },
  'about.description': {
    en: 'Al-Bar Industries is a pioneer in manufacturing Glass Reinforced Plastic (GRP) products in the region. With years of experience and cutting-edge technology, we provide high-quality solutions for infrastructure projects.',
    ar: 'مصنع البر للصناعات المتطورة هو رائد في تصنيع منتجات البلاستيك المقوى بالألياف الزجاجية (GRP) في المنطقة. مع سنوات من الخبرة والتكنولوجيا المتطورة، نقدم حلولًا عالية الجودة لمشاريع البنية التحتية.',
  },
  'about.learnMore': {
    en: 'Learn More',
    ar: 'اقرأ المزيد',
  },
  'contact.title': {
    en: 'Contact Us',
    ar: 'تواصل معنا',
  },
  'contact.subtitle': {
    en: 'Get in touch with our team',
    ar: 'تواصل مع فريقنا',
  },
  'contact.name': {
    en: 'Full Name',
    ar: 'الاسم الكامل',
  },
  'contact.email': {
    en: 'Email Address',
    ar: 'البريد الإلكتروني',
  },
  'contact.phone': {
    en: 'Phone Number',
    ar: 'رقم الهاتف',
  },
  'contact.message': {
    en: 'Your Message',
    ar: 'رسالتك',
  },
  'contact.submit': {
    en: 'Send Message',
    ar: 'إرسال الرسالة',
  },
  'quote.title': {
    en: 'Request a Quote',
    ar: 'طلب عرض سعر',
  },
  'quote.subtitle': {
    en: 'Fill the form below for a custom quote',
    ar: 'املأ النموذج أدناه للحصول على عرض سعر مخصص',
  },
  'quote.product': {
    en: 'Product Type',
    ar: 'نوع المنتج',
  },
  'quote.quantity': {
    en: 'Quantity',
    ar: 'الكمية',
  },
  'quote.specifications': {
    en: 'Specifications',
    ar: 'المواصفات',
  },
  'quote.submit': {
    en: 'Request Quote',
    ar: 'طلب عرض سعر',
  },
  'gallery.title': {
    en: 'Image Gallery',
    ar: 'معرض الصور',
  },
  'gallery.subtitle': {
    en: 'See our products in action',
    ar: 'شاهد منتجاتنا في العمل',
  },
  'login.title': {
    en: 'Distributor Login',
    ar: 'تسجيل دخول الموزعين',
  },
  'login.username': {
    en: 'Username',
    ar: 'اسم المستخدم',
  },
  'login.password': {
    en: 'Password',
    ar: 'كلمة المرور',
  },
  'login.submit': {
    en: 'Login',
    ar: 'تسجيل الدخول',
  },
  'login.forgotPassword': {
    en: 'Forgot Password?',
    ar: 'نسيت كلمة المرور؟',
  },
  'footer.rights': {
    en: 'All Rights Reserved',
    ar: 'جميع الحقوق محفوظة',
  },
  'footer.privacy': {
    en: 'Privacy Policy',
    ar: 'سياسة الخصوصية',
  },
  'footer.terms': {
    en: 'Terms of Service',
    ar: 'شروط الخدمة',
  },
};

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocale] = useState<Locale>('ar');
  const [dir, setDir] = useState('rtl');

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    setDir(locale === 'ar' ? 'rtl' : 'ltr');
    
    // Apply appropriate font family based on locale
    if (locale === 'ar') {
      document.body.classList.add('font-arabic');
      document.body.classList.remove('font-sans');
    } else {
      document.body.classList.add('font-sans');
      document.body.classList.remove('font-arabic');
    }
  }, [locale]);

  const t = (key: string): string => {
    return translations[key]?.[locale] || key;
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t, dir }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
};
