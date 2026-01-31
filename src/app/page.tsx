import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero';
import ServicesSection from '@/components/sections/services';
import TestimonialsSection from '@/components/sections/testimonials';
import AppointmentSection from '@/components/sections/appointment';
import FaqSection from '@/components/sections/faq';
import ContactSection from '@/components/sections/contact';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ServicesSection />
        <TestimonialsSection />
        <AppointmentSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
