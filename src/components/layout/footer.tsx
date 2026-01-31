import Link from 'next/link';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';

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

export default function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container max-w-7xl px-4 md:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ToothIcon className="h-5 w-5 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} SorrisoSaudavel. Todos os direitos reservados.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </footer>
  );
}
