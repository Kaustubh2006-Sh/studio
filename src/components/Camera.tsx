'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from './ui/alert';
import { uploadImage } from '@/lib/actions';
import { Loader2, Camera as CameraIcon, RefreshCw, Upload } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';

export default function Camera() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const batchId = searchParams.get('batchId'); // Example: /capture?batchId=XYZ

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Not Supported',
          description: 'Your browser does not support camera access.',
        });
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings.',
        });
      }
    };

    getCameraPermission();

    return () => {
      // Cleanup: stop camera stream when component unmounts
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);

  const handleCapture = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);

        // Pause video and stream
        video.pause();
         if (video.srcObject) {
            const stream = video.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
      }
    }
  }, [videoRef, canvasRef]);

  const handleRetake = useCallback(() => {
    setCapturedImage(null);
    if (videoRef.current) {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
            .then(stream => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.play();
                }
            })
            .catch(err => console.error(err));
    }
  }, []);

  const handleUpload = async () => {
    if (!capturedImage) return;
    if (!batchId) {
        toast({
            variant: 'destructive',
            title: 'Batch ID Missing',
            description: 'Cannot upload image without a batch ID. Please create a batch first.',
        });
        router.push('/');
        return;
    }

    setIsUploading(true);
    try {
      const blob = await (await fetch(capturedImage)).blob();
      const formData = new FormData();
      formData.append('image', blob, 'capture.jpg');
      formData.append('batchId', batchId);

      const result = await uploadImage(formData);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: 'Upload Successful',
        description: 'Image has been attached to the batch.',
      });
      // Redirect to the trace page for the batch
      router.push(`/trace/${batchId}`);

    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Upload Failed',
        description: error.message || 'An unknown error occurred.',
      });
    } finally {
      setIsUploading(false);
    }
  };
  
  if (hasCameraPermission === null) {
    return (
        <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Initializing Camera...</span>
        </div>
    );
  }

  if (hasCameraPermission === false) {
    return (
        <Alert variant="destructive" className="w-full max-w-md">
            <AlertTitle>Camera Access Required</AlertTitle>
            <AlertDescription>
            Camera access was denied or is not available. Please check your browser settings and refresh the page.
            </AlertDescription>
        </Alert>
    );
  }

  return (
    <Card className="w-full max-w-2xl">
        <CardHeader>
            <CardTitle>
                {capturedImage ? 'Image Preview' : 'Live Camera'}
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="relative aspect-video w-full overflow-hidden rounded-md border bg-muted">
                {capturedImage ? (
                    <img src={capturedImage} alt="Captured preview" className="h-full w-full object-cover" />
                ) : (
                    <video ref={videoRef} className="h-full w-full object-cover" autoPlay playsInline muted />
                )}
                <canvas ref={canvasRef} className="hidden" />
            </div>
            {!batchId && (
                 <Alert variant="destructive" className="mt-4">
                    <AlertTitle>No Batch Selected</AlertTitle>
                    <AlertDescription>
                        To attach a photo, please first create a batch from the dashboard. You will be redirected.
                    </AlertDescription>
                </Alert>
            )}
        </CardContent>
        <CardFooter className="flex justify-center gap-4">
            {capturedImage ? (
                <>
                    <Button variant="outline" onClick={handleRetake} disabled={isUploading}>
                        <RefreshCw className="mr-2"/>
                        Retake
                    </Button>
                    <Button onClick={handleUpload} disabled={isUploading || !batchId}>
                        {isUploading ? (
                            <Loader2 className="mr-2 animate-spin" />
                        ) : (
                            <Upload className="mr-2"/>
                        )}
                        {isUploading ? 'Uploading...' : 'Upload Image'}
                    </Button>
                </>
            ) : (
                <Button onClick={handleCapture} size="lg">
                    <CameraIcon className="mr-2" />
                    Capture Photo
                </Button>
            )}
        </CardFooter>
    </Card>
  );
}
