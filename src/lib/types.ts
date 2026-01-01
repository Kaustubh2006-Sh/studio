export interface LogEntry {
  status: 'Harvested' | 'In-Transit' | 'At Retailer' | 'Sold';
  timestamp: string;
  location: string;
  signature: string;
}

export interface Batch {
  id: string;
  cropName: string;
  harvestDate: string;
  farmLocation: string;
  qualityGrade: string;
  logs: LogEntry[];
}
