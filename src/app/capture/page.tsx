import Camera from '@/components/Camera';
import { Suspense } from 'react';

function CapturePageContent() {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] px-4 py-12">
        <h1 className="text-3xl font-bold mb-4">Capture Batch Photo</h1>
        <p className="text-muted-foreground mb-8">Take a picture of the produce to attach to the batch record.</p>
        <Camera />
    </div>
  );
}

export default function CapturePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CapturePageContent />
        </Suspense>
    );
}
