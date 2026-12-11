import type { ActivityData, HomeData, Offer, WalletData, Errand } from './types';

export interface TumaApi {
  getHomeData(mode: 'request' | 'help'): Promise<HomeData>;
  getActivity(): Promise<ActivityData>;
  getWallet(): Promise<WalletData>;
  getOffers(errandId: string): Promise<Offer[]>;
  createErrand(input: Pick<Errand, 'category' | 'title' | 'location' | 'destination' | 'price' | 'note'>): Promise<Errand>;
  submitOffer(errandId: string, price: number): Promise<Offer>;
  chooseOffer(errandId: string, offerId: string): Promise<Errand>;
  startErrand(errandId: string): Promise<Errand>;
  completeErrand(errandId: string, code: string): Promise<Errand>;
}
