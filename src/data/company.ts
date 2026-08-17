export interface CompanyData {
  name: string;
  tagline: string;
  description: string;
  whatsapp: {
    number: string;
    displayNumber: string;
    bookingMessageTemplate: string;
  };
  address: string;
  hours: {
    weekdays: string;
    weekends: string;
  };
  social: {
    instagram: string;
  };
}

export const companyData: CompanyData = {
  name: 'FindFresh',
  tagline: 'Fresh Clothes. Fresh Life.',
  description: 'FindFresh is a modern mid-to-premium laundry business offering Full Service, Self Service, Kiloan, Satuan, and Pickup & Delivery.',
  whatsapp: {
    number: '6281234567890', // Format for WA API (country code without +)
    displayNumber: '+62 812-3456-7890',
    bookingMessageTemplate: 'Halo FindFresh! Saya ingin memesan layanan laundry.\n\nDetail:\n- Nama: \n- Layanan: {service_name}\n- Estimasi Berat/Jumlah: {quantity}\n- Opsi Pengiriman: {delivery_option}\n- Alamat (jika delivery): \n\nMohon info ketersediaan. Terima kasih!',
  },
  address: 'Jl. Sudirman No. 123, Jakarta Selatan',
  hours: {
    weekdays: '07:00 - 21:00',
    weekends: '08:00 - 20:00',
  },
  social: {
    instagram: '@findfreshlaundry',
  }
};
