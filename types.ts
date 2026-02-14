
export type Screen = 
  | 'LOGIN' 
  | 'HOME' 
  | 'PLINEAR_MENU'
  | 'PLINEAR_CONTACTS' 
  | 'PLINEAR_DETAILS'
  | 'TRANSFER_DESTINATION'
  | 'TRANSFER_AMOUNT'
  | 'SUCCESS'
  | 'PAY_SERVICES'
  | 'SERVICE_BILLS'
  | 'BLOCK_CARD'
  | 'MY_QR'
  | 'SCAN_QR'
  | 'PROMOTIONS'
  | 'TRANSPORT_RECHARGE'
  | 'HELP';

export interface Contact {
  id: string;
  name: string;
  phone: string;
  initials: string;
}

export interface Account {
  id: string;
  type: string;
  balance: number;
  number: string;
}

export interface Service {
  id: string;
  name: string;
  provider: string;
}

export interface TransactionResult {
  title: string;
  date: string;
  details: { label: string; value: string }[];
  buttonLabel: string;
}
