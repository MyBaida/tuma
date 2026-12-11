import type { TumaApi } from './client';
import type { ActivityData, Errand, ErrandStatus, HomeData, Offer, WalletData } from './types';

let activeErrand: Errand = {
  id: 'errand-active',
  category: 'Pharmacy run',
  title: 'Prescription pickup',
  location: 'Ernest Chemist, Oxford Street',
  destination: '14 Ringway Link, Ringway Estates',
  price: 25,
  distance: '1.4 km away',
  postedAt: 'Today, 11:15 AM',
  status: 'open',
  requester: 'Ama',
  completionCode: '4829',
};

const nearbyErrands: Errand[] = [
  {
    id: 'errand-1',
    category: 'Pharmacy run',
    title: 'Pick up prescription at Ernest Chemist',
    location: 'Ernest Chemist, Oxford Street',
    price: 25,
    distance: '1.4 km away',
    postedAt: '4 min ago',
    status: 'open',
    requester: 'Ama',
    note: 'Collect prescription and drop off at Ringway Link.',
  },
  {
    id: 'errand-2',
    category: 'Queue and paperwork',
    title: 'Submit Ghana Card renewal form',
    location: 'NIA office, Accra Central',
    price: 40,
    distance: '2.8 km away',
    postedAt: '11 min ago',
    status: 'open',
    requester: 'Kojo',
  },
  {
    id: 'errand-3',
    category: 'Shop and deliver',
    title: 'Help carry groceries upstairs at Labone',
    location: 'Labone, Accra',
    price: 20,
    distance: '3.1 km away',
    postedAt: '18 min ago',
    status: 'open',
    requester: 'Esi',
  },
];

const offers: Offer[] = [
  { id: 'offer-1', errandId: 'errand-active', helper: 'Kofi Mensah', initials: 'KM', rating: 4.9, completed: 142, distance: '1.4 km', price: 25, counterOffer: false, verified: true },
  { id: 'offer-2', errandId: 'errand-active', helper: 'Abena Darko', initials: 'AD', rating: 4.8, completed: 67, distance: '0.8 km', price: 28, counterOffer: true, verified: true },
  { id: 'offer-3', errandId: 'errand-active', helper: 'Yaw Boateng', initials: 'YB', rating: 4.7, completed: 31, distance: '2.1 km', price: 25, counterOffer: false, verified: true },
];

const transactions = [
  { id: 'tx-1', title: 'Prescription pickup', amount: 28, date: 'Today, 11:15 PM', status: 'in_escrow' as const, type: 'debit' as const },
  { id: 'tx-2', title: 'MTN MoMo payout', amount: 120, date: 'Yesterday', status: 'completed' as const, type: 'credit' as const },
  { id: 'tx-3', title: 'Document drop-off', amount: 45, date: 'Dec 4, 3:40 PM', status: 'completed' as const, type: 'credit' as const },
  { id: 'tx-4', title: 'Grocery run, Labone', amount: 30, date: 'Dec 2, 8:35 AM', status: 'completed' as const, type: 'credit' as const },
];

const wait = async <T,>(value: T): Promise<T> => new Promise((resolve) => setTimeout(() => resolve(value), 280));

const allowedStatusChanges: Record<ErrandStatus, ErrandStatus[]> = {
  draft: ['open', 'cancelled'],
  open: ['assigned', 'cancelled'],
  assigned: ['in_progress', 'cancelled'],
  in_progress: ['completed', 'disputed'],
  completed: [],
  cancelled: [],
  disputed: ['completed', 'cancelled'],
};

const transitionErrand = (errand: Errand, status: ErrandStatus): Errand => {
  if (!allowedStatusChanges[errand.status].includes(status)) {
    throw new Error(`Cannot change errand status from ${errand.status} to ${status}`);
  }

  return { ...errand, status };
};

export const mockApi: TumaApi = {
  getHomeData: () => wait({
    activeErrand: ['assigned', 'in_progress'].includes(activeErrand.status) ? activeErrand : undefined,
    nearbyErrands,
  }),
  getActivity: () => wait({
    errands: ['assigned', 'in_progress', 'completed'].includes(activeErrand.status)
      ? [activeErrand, nearbyErrands[1], nearbyErrands[2]]
      : nearbyErrands.slice(1),
  }),
  getWallet: () => wait({ balance: 185, escrow: 28, transactions }),
  getOffers: (errandId) => {
    if (errandId !== activeErrand.id) {
      throw new Error('Errand not found');
    }
    return wait(offers);
  },
  createErrand: async (input) => {
    activeErrand = {
      ...input,
      id: 'errand-active',
      status: 'draft',
      distance: 'Nearby',
      postedAt: 'Just now',
      requester: 'Ama',
      completionCode: '4829',
    };
    activeErrand = transitionErrand(activeErrand, 'open');
    return wait(activeErrand);
  },
  submitOffer: async (errandId, price) => {
    if (errandId !== activeErrand.id || activeErrand.status !== 'open') {
      throw new Error('Errand is not accepting offers');
    }
    return wait({ id: 'offer-new', errandId, helper: 'Ama', initials: 'AM', rating: 4.9, completed: 18, distance: '0.6 km', price, counterOffer: true, verified: true });
  },
  chooseOffer: async (errandId, offerId) => {
    if (errandId !== activeErrand.id) {
      throw new Error('Errand not found');
    }

    const offer = offers.find((item) => item.id === offerId && item.errandId === errandId);
    if (!offer) {
      throw new Error('Offer not found');
    }

    activeErrand = transitionErrand({ ...activeErrand, helper: offer.helper }, 'assigned');
    return wait(activeErrand);
  },
  startErrand: async (errandId) => {
    if (errandId !== activeErrand.id) {
      throw new Error('Errand not found');
    }

    activeErrand = transitionErrand(activeErrand, 'in_progress');
    return wait(activeErrand);
  },
  completeErrand: async (errandId, code) => {
    if (errandId !== activeErrand.id) {
      throw new Error('Errand not found');
    }
    if (!activeErrand.completionCode || code !== activeErrand.completionCode) {
      throw new Error('Invalid completion code');
    }

    activeErrand = transitionErrand(activeErrand, 'completed');
    return wait(activeErrand);
  },
};
