export type PricingUnit = 'kg' | 'pcs' | 'set' | 'meter' | 'load';
export type ServiceType = 'full-service' | 'self-service' | 'satuan' | 'pickup-delivery';

export interface PricingItem {
  id: string;
  serviceId: ServiceType;
  name: string;
  price: number;
  unit: PricingUnit;
  description?: string;
  minQuantity?: number;
  isStartingPrice?: boolean; // True for "Mulai dari"
}

export const pricingList: PricingItem[] = [
  // Full Service (Kiloan)
  {
    id: 'p-cuci-kering',
    serviceId: 'full-service',
    name: 'Cuci Kering',
    price: 8000,
    unit: 'kg',
    description: 'Cuci bersih dan kering, tanpa setrika.',
    minQuantity: 3
  },
  {
    id: 'p-cuci-setrika',
    serviceId: 'full-service',
    name: 'Cuci Setrika',
    price: 11000,
    unit: 'kg',
    description: 'Cuci bersih, kering, dan setrika lipat rapi.',
    minQuantity: 3
  },
  {
    id: 'p-setrika',
    serviceId: 'full-service',
    name: 'Setrika',
    price: 6000,
    unit: 'kg',
    description: 'Hanya setrika dan lipat rapi pakaian bersih.',
    minQuantity: 3
  },

  // Satuan (Special Items)
  {
    id: 'p-satuan-sprei',
    serviceId: 'satuan',
    name: 'Sprei',
    price: 18000,
    unit: 'pcs',
    isStartingPrice: true
  },
  {
    id: 'p-satuan-selimut',
    serviceId: 'satuan',
    name: 'Selimut',
    price: 25000,
    unit: 'pcs',
    isStartingPrice: true
  },
  {
    id: 'p-satuan-bedcover',
    serviceId: 'satuan',
    name: 'Bed Cover',
    price: 30000,
    unit: 'pcs',
    isStartingPrice: true
  },
  {
    id: 'p-satuan-tas',
    serviceId: 'satuan',
    name: 'Tas',
    price: 25000,
    unit: 'pcs',
    isStartingPrice: true
  },
  {
    id: 'p-satuan-sepatu',
    serviceId: 'satuan',
    name: 'Sepatu',
    price: 35000,
    unit: 'pcs',
    isStartingPrice: true
  },
  {
    id: 'p-satuan-seragam',
    serviceId: 'satuan',
    name: 'Seragam',
    price: 12000,
    unit: 'set',
    isStartingPrice: true
  },
  {
    id: 'p-satuan-boneka',
    serviceId: 'satuan',
    name: 'Boneka',
    price: 25000,
    unit: 'pcs',
    isStartingPrice: true
  },
  {
    id: 'p-satuan-jas',
    serviceId: 'satuan',
    name: 'Jas',
    price: 35000,
    unit: 'pcs',
    isStartingPrice: true
  },
  {
    id: 'p-satuan-gorden',
    serviceId: 'satuan',
    name: 'Gorden',
    price: 20000,
    unit: 'kg',
    isStartingPrice: true
  },
  {
    id: 'p-satuan-karpet',
    serviceId: 'satuan',
    name: 'Karpet',
    price: 15000,
    unit: 'meter',
    isStartingPrice: true
  },
  {
    id: 'p-satuan-helm',
    serviceId: 'satuan',
    name: 'Helm',
    price: 20000,
    unit: 'pcs',
    isStartingPrice: false
  },

  // Self Service
  {
    id: 'p-self-wash',
    serviceId: 'self-service',
    name: 'Cuci',
    price: 10000,
    unit: 'load',
    description: '1 load (Maks 5kg)'
  },
  {
    id: 'p-self-wash-dry',
    serviceId: 'self-service',
    name: 'Cuci + Kering',
    price: 20000,
    unit: 'load',
    description: '1 load (Maks 5kg)'
  }
];

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};
