import type { BaseRecord, RecordId } from './base';

export type Grade = BaseRecord & {
  className: string;
  classCode?: string;
  targetIds?: RecordId[];
  totalDonationsSum?: number; 
  donationsCount?: number;    
};

export type Target = BaseRecord & {
  targetId: string;
  name: string;
  sum: number;
  gradeIds?: RecordId[];
};
