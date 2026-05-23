export interface Stopover {
  id: string;
  name: string;
  distance?: string; // from previous stop in text, e.g. "656 Km"
  duration?: string; // e.g. "12hr"
  expectedPrice: number; // in INR
  description: string;
  image: string;
  precautions: string[];
  coordinates: { x: number; y: number }; // Relative coordinates (0 to 100) on our visual roadmap canvas
  isSuggested?: boolean; // if added to fill gaps
  tags: string[];
  bookingNeeded?: boolean;
  bookingReason?: string;
  bookingFeeType?: 'Per Person' | 'Fixed/Vehicle' | 'Combined';
  bookingFeePerMember?: number;
  bookingWindow?: string;
}

export interface DayPlan {
  dayNumber: number;
  title: string;
  routeSummary: string;
  stops: Stopover[];
  generalPrecautions: string[];
  bannerImage: string;
}

export interface BudgetItem {
  id: string;
  dayNumber?: number; // optional day it's associated with
  category: 'Fuel' | 'Food' | 'Stay' | 'Tickets' | 'Shopping' | 'Misc';
  name: string;
  amount: number;
  notes?: string;
  payer?: string;         // Name of the member who paid
  splitWith?: string[];   // Array of member names who share this expense. If empty, split among all.
  splitType?: 'equal' | 'custom';
  customShares?: { [memberName: string]: number }; // In case of custom splits, who owes how much
}

export interface PackingItem {
  id: string;
  item: string;
  category: 'Clothing' | 'Electronics' | 'Documents' | 'First Aid' | 'Toiletries' | 'Monsoon Gear';
  packed: boolean;
}
