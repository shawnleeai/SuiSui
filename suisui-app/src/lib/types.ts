export interface Storage {
  getItem: (name: string) => string | null;
  setItem: (name: string, value: string) => void;
  removeItem: (name: string) => void;
}

export interface HealthRecord {
  id: string;
  date: string;
  bpSys: number;
  bpDia: number;
  heartRate: number;
  steps: number;
  medTaken: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}
