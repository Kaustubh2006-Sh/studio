export interface LogEntry {
  status: 'Harvested' | 'In-Transit' | 'At Retailer' | 'Sold';
  timestamp: string;
  location: string;
  signature: string;
}

export interface Batch {
  id: string;
  farmerId: string;
  cropName: string;
  harvestDate: string;
  farmLocation: string;
  qualityGrade: string;
  logs: LogEntry[];
  imageUrl?: string;
}

export interface Farmer {
    id: string; // Firebase Auth UID
    email: string;
    name: string;
    registrationDate: string;
}

export interface PlantDiagnosis {
  identification: {
    isPlant: boolean;
    commonName: string;
    latinName: string;
  };
  diagnosis: {
    isHealthy: boolean;
    diagnosis: string;
  };
}
