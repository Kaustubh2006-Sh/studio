import Link from 'next/link';
import { Leaf } from 'lucide-react';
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
          <Button variant="ghost" asChild>
            <Link href="/">Farmer Dashboard</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/ussd-sim">USSD Sim</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
