import type { BaseRecord, RecordId } from './base';

export type Student = BaseRecord & {
  studentId: string;
  name: string;               
  gradeId?: RecordId;
  gradeClass?: string;        
  gradeName?: string;         
  totalDonationsSum?: number; 
  cardsBalance?: number;      
  cardsOrdered?: number;      
  isPrint?: boolean;          
};

// Authentication/login DTOs
export type LoginResult = { studentId: string; name: string };
export type KasharitLogin = { studentId: string; name: string; className: string; classId: string };
