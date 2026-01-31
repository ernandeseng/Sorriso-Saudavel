import { Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-secondary">
      <div className="container max-w-7xl px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Entre em Contato</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Estamos aqui para ajudar. Envie-nos uma mensagem ou visite-nos.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Envie uma Mensagem</h3>
            <form action="#" className="space-y-4">
              <Input type="text" placeholder="Seu Nome" />
              <Input type="email" placeholder="Seu Email" />
              <Input type="text" placeholder="Assunto" />
              <Textarea placeholder="Sua Mensagem" />
              <Button type="submit" className="w-full">Enviar Mensagem</Button>
            </form>
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-4">Nossas Informações</h3>
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold">Endereço</h4>
                    <p className="text-muted-foreground">Rua das Flores, 123, Centro<br />São Paulo, SP - 01234-567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold">Telefone</h4>
                    <p className="text-muted-foreground">(11) 98765-4321</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <p className="text-muted-foreground">contato@sorrisosaudavel.com.br</p>
                  </div>
                </div>
              </CardContent>
            </Card>
             <div className="space-y-2">
                <h4 className="text-lg font-semibold">Horário de Funcionamento</h4>
                <p className="text-muted-foreground">Segunda a Sexta: 08:00 - 18:00</p>
                <p className="text-muted-foreground">Sábado: 09:00 - 13:00</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
