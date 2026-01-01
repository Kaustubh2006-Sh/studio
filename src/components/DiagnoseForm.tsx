'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { getPlantDiagnosis } from '@/lib/actions';
import type { PlantDiagnosis } from '@/lib/types';
import { Loader2, Bot, UploadCloud, Leaf, AlertCircle, HeartPulse, ShieldX } from 'lucide-react';
import Image from 'next/image';

export default function DiagnoseForm() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [diagnosis, setDiagnosis] = useState<PlantDiagnosis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] ?? null;
    setFile(selectedFile);
    setDiagnosis(null);
    setError(null);

    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file to upload.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setDiagnosis(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const photoDataUri = reader.result as string;
        const result = await getPlantDiagnosis(photoDataUri);
        if (result.error) {
            throw new Error(result.error);
        }
        setDiagnosis(result.diagnosis);
      };
      reader.onerror = () => {
          throw new Error('Could not read the file.');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Upload Plant Image</CardTitle>
        <CardDescription>Select an image of the plant you want to diagnose.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="plant-image">Image</Label>
            <Input id="plant-image" type="file" accept="image/*" onChange={handleFileChange} />
          </div>

          {preview && (
            <div className="relative aspect-video w-full max-w-md mx-auto overflow-hidden rounded-md border bg-muted">
                <Image src={preview} alt="Plant preview" layout="fill" objectFit="cover" />
            </div>
          )}

          <Button type="submit" className="w-full" disabled={isLoading || !file}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
            {isLoading ? 'Diagnosing...' : 'Diagnose Plant'}
          </Button>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {diagnosis && (
            <Card className="bg-muted/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Leaf className="text-primary"/>
                        Analysis Result
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {!diagnosis.identification.isPlant ? (
                        <Alert>
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Not a Plant</AlertTitle>
                            <AlertDescription>The AI determined the image is likely not a plant.</AlertDescription>
                        </Alert>
                    ) : (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-lg">Identification</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-1">
                                        <p><strong>Common Name:</strong> {diagnosis.identification.commonName}</p>
                                        <p className="italic"><strong>Latin Name:</strong> {diagnosis.identification.latinName}</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-lg flex items-center gap-2">
                                            {diagnosis.diagnosis.isHealthy ? <HeartPulse className="text-green-500" /> : <ShieldX className="text-destructive" />}
                                             Health Status
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className={diagnosis.diagnosis.isHealthy ? 'text-green-600' : 'text-amber-700'}>
                                            {diagnosis.diagnosis.isHealthy ? 'The plant appears to be healthy.' : 'The plant shows signs of a potential issue.'}
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">Diagnosis</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="whitespace-pre-wrap">{diagnosis.diagnosis.diagnosis}</p>
                                </CardContent>
                            </Card>
                        </div>
                    )}
                </CardContent>
            </Card>
          )}
        </CardContent>
      </form>
    </Card>
  );
}
