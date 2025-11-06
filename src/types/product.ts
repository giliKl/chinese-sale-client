import type { BaseRecord, RecordId } from './base';

export type Product = BaseRecord & {
  name: string;            
  code: string;            
  price: number;           
  discount?: number;       
  details?: string;        
  donationAmount?: number; 
};

export type Gift = BaseRecord & {
  code: string;        
  name: string;        
  amount: number;      
  numCredits: number;  
};

export type CardToDonation = BaseRecord & {
  productId: RecordId;
  donationId: RecordId;
  cardsAmount: number;
};
