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
  { commodity: 'Wheat', price: 20060, change: 200, changePercent: 1.01, region: 'India' },
  { commodity: 'Corn', price: 14440, change: -100, changePercent: -0.69, region: 'India' },
  { commodity: 'Soybeans', price: 44000, change: 460, changePercent: 1.06, region: 'India' },
  { commodity: 'Rice', price: 32016, change: -248, changePercent: -0.77, region: 'India' },
  { commodity: 'Cotton', price: 6824, change: 36, changePercent: 0.53, region: 'India' },
  { commodity: 'Tomatoes', price: 96, change: 4, changePercent: 4.35, region: 'India' },
  { commodity: 'Potatoes', price: 64, change: -1.6, changePercent: -2.44, region: 'India' },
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
                    <TableHead className="text-right">Price (INR)</TableHead>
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
