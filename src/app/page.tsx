'use client'

import FarmerDashboard from '@/components/FarmerDashboard';
import QrCodeDisplay from '@/components/QrCodeDisplay';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

export default function Home({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const batchId = searchParams?.batchId as string | undefined;
  const { user, isUserLoading } = useUser();

  const renderContent = () => {
    if (isUserLoading) {
      return (
        <div className="flex justify-center items-center h-40">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      );
    }
    if (batchId) {
        return <QrCodeDisplay batchId={batchId} />;
    }
    if (user) {
      return <FarmerDashboard />;
    }
    return (
        <div className="text-center">
            <p className="mb-4">Please log in to manage your farm batches.</p>
            <Button asChild>
                <Link href="/login">Go to Login</Link>
            </Button>
        </div>
    );
  };

  return (
    <div className="relative isolate pt-14">
      <div
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#50C878] to-[#a29ffc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
      <div className="mx-auto max-w-4xl py-12 sm:py-24 lg:py-32 px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary sm:text-6xl">
            VeriFarm
          </h1>
          <p className="mt-6 text-lg leading-8 text-foreground/80">
            Securing the journey from farm to fork. Create a transparent, verifiable history for your produce.
          </p>
        </div>
        <div className="mt-16">
            {renderContent()}
        </div>
      </div>
    </div>
  );
}
