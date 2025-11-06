import type { BaseRecord, RecordId } from './base';

export type Donation = BaseRecord & {
  donationId: number;       
  donationType?: string;    
  donorName: string;        
  donationSum: number;     
  address?: string;
  phoneNumber?: string;
  mop?: string;             
  isRecepie?: boolean;
  recepieName?: string;
  studentId?: RecordId;
  gradeId?: RecordId;
  nameStudent?: string;     
  status?: string;          
  packageId?: RecordId;
  packageName?: string;
  numberOfCards?: number;
  captureType?: string;     
  date?: string;           
};

// View/DTO types used by client slices
export type DonationItem = {
  id: string;
  donationId: string | number;
  sum: number;
  date: string;
  paymentMethod: string;
  donationName: string;
  package: string | null;
  status: string | null;
  selectedCards: string;
};

export type DonationProducts = {
  products: Array<{ key: string; cardsAmount: number }>;
  package: string | null;
  recordId: string | null;
  donationSum: number;
  id: string | null;
};

export type DonationDetails = {
  sum: number;
  date: string;
  paymentMethodEN: string;
  package: string;
  donationId: string;
  isDailyWinner: boolean;
};

export type DonationRecordLookup = { recordId: string; totalDonations: number };

export type DonationListItem = {
  id: string;
  studentName: string;
  amount: number;
  paymentMethod: string;
  package: string;
};
