'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "./ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";

const marketData = [
  { commodity: 'Wheat', price: 250.75, change: 2.50, changePercent: 1.01, region: 'North' },
  { commodity: 'Corn', price: 180.50, change: -1.25, changePercent: -0.69, region: 'Central' },
  { commodity: 'Soybeans', price: 550.00, change: 5.75, changePercent: 1.06, region: 'South' },
  { commodity: 'Rice', price: 400.20, change: -3.10, changePercent: -0.77, region: 'East' },
  { commodity: 'Cotton', price: 85.30, change: 0.45, changePercent: 0.53, region: 'West' },
  { commodity: 'Tomatoes', price: 1.20, change: 0.05, changePercent: 4.35, region: 'North' },
  { commodity: 'Potatoes', price: 0.80, change: -0.02, changePercent: -2.44, region: 'Central' },
];

export default function MarketPrices() {
  return (
    <Card className="max-w-4xl mx-auto">
        <CardHeader>
            <CardTitle>Commodity Prices</CardTitle>
            <CardDescription>All prices are per metric ton unless otherwise specified.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Commodity</TableHead>
                    <TableHead>Region</TableHead>
                    <TableHead className="text-right">Price (USD)</TableHead>
                    <TableHead className="text-right">Change</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {marketData.map((item) => (
                    <TableRow key={item.commodity}>
                        <TableCell className="font-medium">{item.commodity}</TableCell>
                        <TableCell>
                            <Badge variant="outline">{item.region}</Badge>
                        </TableCell>
                        <TableCell className="text-right font-mono">${item.price.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                            <span className={`flex items-center justify-end gap-1 ${item.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {item.change > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                                {item.change.toFixed(2)} ({item.changePercent.toFixed(2)}%)
                            </span>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
  );
}
