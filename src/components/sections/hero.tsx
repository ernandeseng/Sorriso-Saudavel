import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 text-center p-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-shadow animate-fade-in-down font-headline">
          Seu sorriso, nossa paixão.
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-primary-foreground/90 mb-8 animate-fade-in-up">
          Na SorrisoSaudavel, combinamos tecnologia de ponta com um cuidado humano e personalizado para garantir a saúde e a beleza do seu sorriso.
        </p>
        <Button size="lg" asChild>
          <Link href="#appointment">Agende sua consulta</Link>
        </Button>
      </div>
    </section>
  );
}
