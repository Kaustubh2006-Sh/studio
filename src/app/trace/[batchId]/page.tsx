import { getBatch } from '@/lib/actions';
import ProductTimeline from '@/components/ProductTimeline';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { notFound } from 'next/navigation';
import AiAnalysis from '@/components/AiAnalysis';
import Image from 'next/image';

export default async function TracePage({ params }: { params: { batchId: string } }) {
  const batch = await getBatch(params.batchId);

  if (!batch) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 sm:py-16">
      <Card className="max-w-4xl mx-auto bg-card/80 backdrop-blur-sm shadow-xl">
        <CardHeader className="text-center">
          <p className="text-sm font-medium text-primary">Batch ID: {batch.id}</p>
          <CardTitle className="text-3xl font-bold font-headline tracking-tight sm:text-4xl">{batch.cropName}</CardTitle>
          <CardDescription>
            Harvested from {batch.farmLocation} on {new Date(batch.harvestDate).toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent className="mt-6 space-y-8">
          {batch.imageUrl && (
            <div className="w-full aspect-video relative rounded-lg overflow-hidden">
                <Image 
                    src={batch.imageUrl}
                    alt={`Image of ${batch.cropName}`}
                    fill
                    className="object-cover"
                    priority
                />
            </div>
          )}
          <ProductTimeline logs={batch.logs} />
        </CardContent>
      </Card>
      <div className="max-w-4xl mx-auto mt-8">
        <AiAnalysis batchHistory={batch.logs} />
      </div>
    </div>
  );
}
