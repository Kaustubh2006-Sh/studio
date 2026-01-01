'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { createBatch, type State } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Link from 'next/link';
import { Camera } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Generating...' : 'Generate QR Code'}
    </Button>
  );
}

export default function FarmerDashboard() {
  const initialState: State = { message: null, errors: {} };
  const [state, dispatch] = useActionState(createBatch, initialState);

  return (
    <Card className="w-full max-w-lg mx-auto bg-card/80 backdrop-blur-sm border-2 border-primary/20 shadow-lg">
      <CardHeader>
        <CardTitle>Register New Harvest</CardTitle>
        <CardDescription>Enter the details of your crop batch to create a new traceability record.</CardDescription>
      </CardHeader>
      <form action={dispatch}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="cropName">Crop Name</Label>
            <Input id="cropName" name="cropName" placeholder="e.g., Organic Tomatoes" required />
            {state?.errors?.cropName && <p className="text-sm text-destructive">{state.errors.cropName[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="farmLocation">Farm Location (Geo-tag)</Label>
            <Input id="farmLocation" name="farmLocation" placeholder="e.g., 'Sunnyvale Farms, CA'" required />
            {state?.errors?.farmLocation && <p className="text-sm text-destructive">{state.errors.farmLocation[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="qualityGrade">Quality Grade</Label>
            <Select name="qualityGrade" required>
              <SelectTrigger id="qualityGrade">
                <SelectValue placeholder="Select grade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Premium">Premium</SelectItem>
                <SelectItem value="Grade A">Grade A</SelectItem>
                <SelectItem value="Grade B">Grade B</SelectItem>
              </SelectContent>
            </Select>
            {state?.errors?.qualityGrade && <p className="text-sm text-destructive">{state.errors.qualityGrade[0]}</p>}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <SubmitButton />
          <Button variant="outline" className="w-full" asChild>
            <Link href="/capture">
              <Camera className="mr-2 h-4 w-4" />
              Add Photo to Batch
            </Link>
          </Button>
          {state?.message && <p className="text-sm text-destructive">{state.message}</p>}
        </CardFooter>
      </form>
    </Card>
  );
}
