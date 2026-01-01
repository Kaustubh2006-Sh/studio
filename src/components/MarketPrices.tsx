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
  { commodity: 'Wheat', price: 24, change: 0.5, changePercent: 2.13, region: 'India' },
  { commodity: 'Corn', price: 22, change: -0.2, changePercent: -0.9, region: 'India' },
  { commodity: 'Soybeans', price: 45, change: 1.2, changePercent: 2.74, region: 'India' },
  { commodity: 'Rice (Paddy)', price: 22.5, change: -0.5, changePercent: -2.17, region: 'India' },
  { commodity: 'Cotton', price: 70, change: 1.5, changePercent: 2.19, region: 'India' },
  { commodity: 'Tomatoes', price: 25, change: 2, changePercent: 8.7, region: 'India' },
  { commodity: 'Potatoes', price: 20, change: -1, changePercent: -4.76, region: 'India' },
];

export default function MarketPrices() {
  return (
    <Card className="max-w-4xl mx-auto">
        <CardHeader>
            <CardTitle>Commodity Prices</CardTitle>
            <CardDescription>All prices are per kilogram (kg) based on recent average market rates.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Commodity</TableHead>
                    <TableHead>Region</TableHead>
                    <TableHead className="text-right">Price (INR/kg)</TableHead>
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
                        <TableCell className="text-right font-mono">₹{item.price.toFixed(2)}</TableCell>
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
