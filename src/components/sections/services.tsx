import { services } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

const ToothIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9.34 2.84 6.28 6.2a2 2 0 0 0-1.28 2.32l1.34 6.5a2 2 0 0 0 2.32 1.28l6.5-1.34a2 2 0 0 0 1.28-2.32l-1.34-6.5a2 2 0 0 0-2.32-1.28L9.34 2.84Z" />
    <path d="m5 6 2.5 2.5" />
    <path d="m14 18 2.5 2.5" />
    <path d="M6 13H2" />
    <path d="M18 13h4" />
  </svg>
);

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary">
      <div className="container max-w-7xl px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Nossos Serviços</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Oferecemos uma gama completa de serviços odontológicos para atender a todas as suas necessidades.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon === 'Tooth' ? ToothIcon : service.icon;
            return (
              <Card key={service.title} className="text-center group hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="items-center">
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{service.description}</CardDescription>
                  <p className="mt-4 font-semibold text-primary">{service.price}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
