import type { BaseRecord, RecordId } from './base';

export type Order = BaseRecord & {
  orderId: string;          
  studentId?: RecordId;
  giftId?: RecordId;
  status?: string;          
  targetId?: RecordId;      
  numCardsGift?: number;    
  stamping?: number;        
  sumOrder?: number;        
  studentName?: string;
  gradeClass?: string;
  className?: string;
  giftName?: string;
};

// Client DTO for gift list per student
export type OrderItem = { giftName: string; giftCode: string };
