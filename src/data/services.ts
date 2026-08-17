export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  isPopular?: boolean;
}

export const services: ServiceCategory[] = [
  {
    id: 'full-service',
    name: 'Full Service Laundry',
    description: 'Terima beres. Kami yang cuci, keringkan, dan setrika dengan rapi.',
    icon: 'washing-machine',
    isPopular: true
  },
  {
    id: 'self-service',
    name: 'Self Service Laundry',
    description: 'Cuci sendiri lebih hemat dan cepat di mesin modern kami.',
    icon: 'timer'
  },
  {
    id: 'kiloan',
    name: 'Kiloan Laundry',
    description: 'Solusi tepat untuk cucian harian dengan perhitungan per kilogram.',
    icon: 'scale'
  },
  {
    id: 'satuan',
    name: 'Satuan Laundry',
    description: 'Perawatan khusus untuk pakaian premium, gaun, jas, atau sepatu.',
    icon: 'hanger'
  },
  {
    id: 'pickup-delivery',
    name: 'Pickup & Delivery',
    description: 'Kami jemput cucian kotor dan antar kembali dalam keadaan bersih.',
    icon: 'truck'
  }
];
