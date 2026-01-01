import { Tractor, Truck, Store, CheckCircle2 } from 'lucide-react';
import type { LogEntry } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

type ProductTimelineProps = {
  logs: LogEntry[];
};

const statusIcons: Record<LogEntry['status'], React.ReactNode> = {
  Harvested: <Tractor className="h-6 w-6" />,
  'In-Transit': <Truck className="h-6 w-6" />,
  'At Retailer': <Store className="h-6 w-6" />,
  Sold: <CheckCircle2 className="h-6 w-6" />,
};

export default function ProductTimeline({ logs }: ProductTimelineProps) {
  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {logs.map((log, logIdx) => (
          <li key={log.signature}>
            <div className="relative pb-8 animate-in fade-in slide-in-from-bottom-5" style={{ animationDelay: `${logIdx * 150}ms` }}>
              {logIdx !== logs.length - 1 ? (
                <span className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-border" aria-hidden="true" />
              ) : null}
              <div className="relative flex items-start space-x-4">
                <div>
                  <div className="relative px-1">
                    <div className="h-10 w-10 bg-primary/20 rounded-full ring-4 ring-background flex items-center justify-center text-primary">
                      {statusIcons[log.status]}
                    </div>
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <Card className="bg-background/70 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg font-semibold">{log.status}</CardTitle>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <CheckCircle2 className="w-4 h-4 text-primary" />
                            <span>Verified</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">{new Date(log.timestamp).toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Location: {log.location}</p>
                        <p className="mt-2 text-xs text-muted-foreground/60 truncate">Signature: {log.signature}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
