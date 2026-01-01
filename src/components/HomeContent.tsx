'use client';

import FarmerDashboard from '@/components/FarmerDashboard';
import QrCodeDisplay from '@/components/QrCodeDisplay';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import WeatherForecast from './WeatherForecast';

export default function HomeContent() {
  const searchParams = useSearchParams();
  const batchId = searchParams.get('batchId');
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
      return (
        <div className="space-y-8">
            <WeatherForecast />
            <FarmerDashboard />
        </div>
      );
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

  return renderContent();
}
