import { getCurrentFarmer } from '@/lib/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitials } from '@/components/Header';
import { notFound } from 'next/navigation';

export default async function ProfilePage() {
  const farmer = await getCurrentFarmer();

  if (!farmer) {
    notFound();
  }

  return (
    <div className="container mx-auto flex items-center justify-center min-h-[calc(100vh-10rem)] px-4 py-12">
      <Card className="w-full max-w-lg">
        <CardHeader className="items-center text-center">
          <Avatar className="h-24 w-24 mb-4">
            <AvatarImage src={undefined} alt={farmer.name} />
            <AvatarFallback className="text-3xl">{getInitials(farmer.name)}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-3xl">{farmer.name}</CardTitle>
          <CardDescription>{farmer.email}</CardDescription>
        </CardHeader>
        <CardContent className="mt-4">
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <span className="text-muted-foreground font-medium">Farmer ID</span>
                <span className="font-mono text-sm">{farmer.id}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <span className="text-muted-foreground font-medium">Registration Date</span>
                <span>{new Date(farmer.registrationDate).toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
