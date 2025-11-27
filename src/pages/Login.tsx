
import { useState } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import MainLayout from '@/layouts/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';

const Login = () => {
  const { t, locale, dir } = useLocale();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate authentication
    setTimeout(() => {
      // This is just a demo - in a real app, you would validate credentials server-side
      if (formData.username.trim() && formData.password.trim()) {
        toast({
          title: locale === 'ar' ? 'تم تسجيل الدخول بنجاح' : 'Login successful',
          description: locale === 'ar' ? 'مرحبًا بك في بوابة الموزعين' : 'Welcome to the distributor portal',
        });
      } else {
        toast({
          variant: 'destructive',
          title: locale === 'ar' ? 'فشل تسجيل الدخول' : 'Login failed',
          description: locale === 'ar' ? 'الرجاء التحقق من بيانات الاعتماد الخاصة بك' : 'Please check your credentials',
        });
      }
      setIsSubmitting(false);
    }, 1500);
  };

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
          <div className="max-w-md mx-auto">
            {/* Login Card */}
            <div className="bg-white rounded-xl shadow-xl p-8 glass-card">
              {/* Logo */}
              <div className="flex justify-center mb-8">
                <img 
                  src="/lovable-uploads/c170a071-ef8d-4c9e-977f-d8cd6db0674a.png" 
                  alt="Al-Bar Industries" 
                  className="h-20 w-20 object-contain" 
                />
              </div>
              
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-brand-blue">
                  {t('login.title')}
                </h1>
                <p className="text-muted-foreground mt-2">
                  {locale === 'ar' 
                    ? 'أدخل بيانات الاعتماد للوصول إلى بوابة الموزعين'
                    : 'Enter your credentials to access the distributor portal'}
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="username" className={cn(
                    "block text-sm font-medium mb-2",
                    dir === 'rtl' ? 'text-right' : 'text-left'
                  )}>
                    {t('login.username')}
                  </label>
                  <Input
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border-brand-blue/20 focus:border-brand-blue focus:ring-brand-blue/20"
                    dir={dir}
                  />
                </div>
                
                <div>
                  <label htmlFor="password" className={cn(
                    "block text-sm font-medium mb-2",
                    dir === 'rtl' ? 'text-right' : 'text-left'
                  )}>
                    {t('login.password')}
                  </label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border-brand-blue/20 focus:border-brand-blue focus:ring-brand-blue/20"
                  />
                </div>
                
                <div className={cn(
                  "flex items-center justify-between",
                  dir === 'rtl' ? 'flex-row-reverse' : 'flex-row'
                )}>
                  <div className="flex items-center">
                    <input
                      id="remember"
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-brand-blue focus:ring-brand-blue/20"
                    />
                    <label htmlFor="remember" className="ml-2 text-sm text-gray-600">
                      {locale === 'ar' ? 'تذكرني' : 'Remember me'}
                    </label>
                  </div>
                  
                  <a href="#" className="text-sm text-brand-blue hover:text-brand-blue/80 transition-colors">
                    {t('login.forgotPassword')}
                  </a>
                </div>
                
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full"
                >
                  {isSubmitting ? 
                    (locale === 'ar' ? 'جاري تسجيل الدخول...' : 'Logging in...') : 
                    t('login.submit')}
                </Button>
              </form>
              
              <div className="mt-8 text-center">
                <p className="text-sm text-muted-foreground">
                  {locale === 'ar' 
                    ? 'للحصول على حساب موزع جديد، يرجى التواصل مع فريق المبيعات'
                    : 'For a new distributor account, please contact our sales team'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Login;
