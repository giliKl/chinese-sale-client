import type { BaseRecord } from './base';

export type PointsSettings = BaseRecord & {
  sum: number;     // סכום תרומה
  points: number;  // כמה נקודות
};

export type PackageSettings = BaseRecord & {
  name: string;          // שם חבילה
  numberOfCards: number; // כמות כרטיסים
  price: number;         // מחיר
  donation?: number;     // חלק לתרומה
};

export type RandomDailyWinnerSettings = BaseRecord & {
  date: string;
  minimumDonation: number;
  winnerSum: number;
};

export type DateFeature = BaseRecord & {
  name: string;
  date: string;
};

// Client DTOs
export type DailyLotteryData = { isShow: boolean; minimumDonation?: number };
export type TodayWinner = { name: string; grade: string };
export type PointsResult = { points: number };
