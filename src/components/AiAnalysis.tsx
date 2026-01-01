'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { getAiAnalysis } from '@/lib/actions';
import type { LogEntry } from '@/lib/types';
import { Bot, Loader2 } from 'lucide-react';

type AiAnalysisProps = {
  batchHistory: LogEntry[];
};

export default function AiAnalysis({ batchHistory }: AiAnalysisProps) {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalysis = async () => {
    setIsLoading(true);
    const result = await getAiAnalysis(batchHistory);
    setAnalysis(result);
    setIsLoading(false);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="w-full" onClick={handleAnalysis}>
            <Bot className="mr-2 h-4 w-4" />
            Get AI-Powered Supply Chain Insights
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px]">
        <SheetHeader>
          <SheetTitle>AI Supply Chain Analysis</SheetTitle>
          <SheetDescription>
            Insights and suggestions for optimizing supply chain practices and product quality based on this batch's history.
          </SheetDescription>
        </SheetHeader>
        <div className="py-8">
            {isLoading && (
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Analyzing history...</span>
                </div>
            )}
            {analysis && (
                <div className="prose prose-sm dark:prose-invert whitespace-pre-wrap rounded-md border bg-muted p-4">
                    {analysis}
                </div>
            )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
