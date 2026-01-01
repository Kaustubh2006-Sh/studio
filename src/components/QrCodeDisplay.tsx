'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import Link from 'next/link';

type QrCodeDisplayProps = {
  batchId: string;
};

export default function QrCodeDisplay({ batchId }: QrCodeDisplayProps) {
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [traceUrl, setTraceUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}/trace/${batchId}`;
      setTraceUrl(url);
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(url)}`;
      setQrCodeUrl(qrApiUrl);
    }
  }, [batchId]);

  return (
    <Card className="w-full max-w-lg mx-auto text-center bg-card/80 backdrop-blur-sm border-2 border-primary/20 shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl text-primary">Batch Created Successfully!</CardTitle>
        <CardDescription>Print and attach this QR code to your batch for traceability.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        {qrCodeUrl ? (
          <div className="p-4 bg-white rounded-lg">
            <Image
              src={qrCodeUrl}
              alt={`QR Code for batch ${batchId}`}
              width={250}
              height={250}
              priority
            />
          </div>
        ) : (
          <div className="w-[250px] h-[250px] bg-muted animate-pulse rounded-lg" />
        )}
        <div className="flex flex-col gap-4 w-full">
            <Button asChild>
                <Link href={traceUrl} target="_blank">View Traceability Page</Link>
            </Button>
            <Button variant="outline" asChild>
                <Link href="/">Register Another Batch</Link>
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
