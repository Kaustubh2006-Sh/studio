import Link from 'next/link';
import { Leaf, Home } from 'lucide-react';
import { Button } from './ui/button';

export default function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary">
          <Leaf className="h-6 w-6" />
          <span className="font-headline">VeriFarm</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <Home className="h-4 w-4" />
              <span className="sr-only">Home</span>
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/">
              <span>Farmer Dashboard</span>
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/ussd-sim">USSD Sim</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
