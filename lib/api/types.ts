export type ErrandStatus =
  | 'draft'
  | 'open'
  | 'assigned'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'disputed';

export type ServiceCategory =
  | 'Queue and paperwork'
  | 'Pickup and deliver'
  | 'Shop and deliver'
  | 'Pharmacy run'
  | 'Helping hand'
  | 'Something else';

export type Errand = {
  id: string;
  category: ServiceCategory;
  title: string;
  location: string;
  destination?: string;
  price: number;
  distance: string;
  postedAt: string;
  status: ErrandStatus;
  requester: string;
  helper?: string;
  completionCode?: string;
  note?: string;
};

export type Offer = {
  id: string;
  errandId: string;
  helper: string;
  initials: string;
  rating: number;
  completed: number;
  distance: string;
  price: number;
  counterOffer: boolean;
  verified: boolean;
};

export type Transaction = {
  id: string;
  title: string;
  amount: number;
  date: string;
  status: 'completed' | 'in_escrow' | 'refunded';
  type: 'credit' | 'debit';
};

export type HomeData = {
  activeErrand?: Errand;
  nearbyErrands: Errand[];
};

export type ActivityData = {
  errands: Errand[];
};

export type WalletData = {
  balance: number;
  escrow: number;
  transactions: Transaction[];
};
