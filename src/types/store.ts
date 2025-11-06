import type { TodayWinner, DailyLotteryData } from './settings';
import type { OrderItem } from './orders';
import type { LoginResult, KasharitLogin } from './student';
import type { DonationDetails, DonationItem, DonationListItem, DonationProducts, DonationRecordLookup } from './donations';

export type StudentsState = {
  login?: LoginResult | null;
  kasharit?: KasharitLogin | null;
  isPrint?: boolean;
  orders: OrderItem[];
  points?: number;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string;
};

export type DonationsState = {
  items: DonationItem[];
  sum?: number;
  products?: DonationProducts | null;
  details?: DonationDetails | null;
  recordLookup?: DonationRecordLookup | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string;
};

export type GradeState = {
  gradeName?: string;
  classSum?: number;
  target?: { name: string; targetSum: number; remainingAmount: number } | null;
  donations: DonationListItem[];
  students: Array<{ studentName: string; todayDonationsSum: number; allDonationsSum: number }>;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string;
};

export type OrdersState = {
  items: OrderItem[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string;
};

export type SettingsState = {
  dateFeature?: string;
  lottery?: DailyLotteryData;
  todayWinners?: TodayWinner[] | string;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string;
};

export type ProductState = Record<string, never>;
