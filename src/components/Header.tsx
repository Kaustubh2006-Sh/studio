'use client';

import Link from 'next/link';
import { Leaf, LogOut, User as UserIcon, Tractor, Home, ScanSearch, LineChart, Languages } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth, useUser } from '@/firebase';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { getAuth } from 'firebase/auth';
import { useTranslation } from '@/language/useTranslation';

export function getInitials(name: string | null | undefined) {
    if (!name) return '??';
    const names = name.split(' ');
    if (names.length > 1) {
        return names[0][0] + names[names.length - 1][0];
    }
    return name.substring(0, 2);
}

export default function Header() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const { t, setLanguage, language } = useTranslation();

  const handleSignOut = () => {
    if (auth) {
      auth.signOut();
    }
  };

  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary">
          <Leaf className="h-6 w-6" />
          <span className="font-headline">{t('title')}</span>
        </Link>
        <nav className="flex items-center gap-1">
           <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <Home className="h-5 w-5" />
              <span className="sr-only">{t('home')}</span>
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/">
              <Tractor className="mr-2 h-4 w-4" />
              <span>{t('farmerDashboard')}</span>
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/diagnose">
              <ScanSearch className="mr-2 h-4 w-4" />
              <span>{t('cropDiagnosis')}</span>
            </Link>
          </Button>
           <Button variant="ghost" asChild>
            <Link href="/market-prices">
                <LineChart className="mr-2 h-4 w-4" />
                <span>{t('marketPrices')}</span>
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/ussd-sim">{t('ussdSim')}</Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Languages className="h-5 w-5" />
                <span className="sr-only">{t('changeLanguage')}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuRadioGroup value={language} onValueChange={setLanguage}>
                <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="hi">हिन्दी</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="mr">मराठी</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {isUserLoading ? (
            <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'User'} />
                    <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.displayName || 'Farmer'}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">
                    <UserIcon className="mr-2 h-4 w-4" />
                    <span>{t('profile')}</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>{t('logOut')}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button variant="ghost" size="icon" asChild>
              <Link href="/login">
                <UserIcon className="h-5 w-5" />
                <span className="sr-only">{t('login')}</span>
              </Link>
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
