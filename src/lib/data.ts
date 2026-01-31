import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { LucideIcon } from 'lucide-react';
import { Droplets, Sparkles, Stethoscope } from 'lucide-react';

type Service = {
  icon: LucideIcon | 'Tooth';
  title: string;
  description: string;
  price: string;
};

export const services: Service[] = [
  {
    icon: Stethoscope,
    title: 'Check-up e Limpeza',
    description: 'Avaliação completa da saúde bucal e limpeza profissional para remover placa e tártaro.',
    price: 'A partir de R$ 250',
  },
  {
    icon: Sparkles,
    title: 'Clareamento Dental',
    description: 'Tratamentos a laser ou com moldeiras para um sorriso mais branco e brilhante.',
    price: 'A partir de R$ 800',
  },
  {
    icon: 'Tooth',
    title: 'Implantes Dentários',
    description: 'Soluções permanentes e de aparência natural para substituir dentes perdidos.',
    price: 'Consulte-nos',
  },
  {
    icon: Droplets,
    title: 'Tratamento de Canal',
    description: 'Procedimento para salvar um dente danificado ou infectado, aliviando a dor e restaurando a função.',
    price: 'A partir de R$ 950',
  },
];

type Testimonial = {
  avatar: string;
  name: string;
  title: string;
  text: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    avatar: PlaceHolderImages.find(img => img.id === 'testimonial-avatar-1')?.imageUrl || '',
    name: 'Ana Silva',
    title: 'Paciente Satisfeita',
    text: 'A equipe da SorrisoSaudavel é incrível! O atendimento é super profissional e atencioso. Meu clareamento ficou perfeito. Recomendo a todos!',
    rating: 5,
  },
  {
    avatar: PlaceHolderImages.find(img => img.id === 'testimonial-avatar-2')?.imageUrl || '',
    name: 'João Pereira',
    title: 'Paciente Satisfeito',
    text: 'Fiz um implante e o resultado superou minhas expectativas. O Dr. Carlos é um excelente profissional. Todo o processo foi tranquilo e sem dor.',
    rating: 5,
  },
  {
    avatar: PlaceHolderImages.find(img => img.id === 'testimonial-avatar-3')?.imageUrl || '',
    name: 'Mariana Costa',
    title: 'Paciente Satisfeita',
    text: 'Desde a recepção até o tratamento, fui muito bem tratada. A clínica é moderna e a limpeza de rotina foi a melhor que já fiz. Virei cliente fiel!',
    rating: 5,
  },
];
