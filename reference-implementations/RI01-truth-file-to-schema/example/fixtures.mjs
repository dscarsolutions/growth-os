// Synthetic examples only.
export const kestrel = {
  kind: 'store',
  org: {
    name: 'Kestrel Apparel',
    url: 'https://www.example.com',
    description: 'Kestrel Apparel is a small online clothing brand making everyday tees and hoodies.',
    logo: 'https://www.example.com/logo.png',
    sameAs: ['https://social.example.org/kestrel'],
  },
  products: [
    { sku: 'KT-001', name: 'Everyday Tee', description: 'Heavyweight cotton tee.', url: 'https://www.example.com/p/everyday-tee', image: 'https://www.example.com/i/tee.jpg', price: '28.00', currency: 'USD', availability: 'in_stock' },
    { sku: 'KH-002', name: 'Trail Hoodie', url: 'https://www.example.com/p/trail-hoodie', price: '64.00', currency: 'USD', availability: 'preorder' },
    { sku: 'KO-003', name: 'Retired Cap', url: 'https://www.example.com/p/retired-cap', price: '18.00', currency: 'USD', availability: 'discontinued' },
  ],
  pages: [{ path: '/' }, { path: '/about' }, { path: '/thanks', indexable: false }],
  faqs: [{ q: 'Do you ship internationally?', a: 'Not yet. We ship within the country only.' }],
};

export const harbor = {
  kind: 'local-service',
  org: {
    name: 'Harbor Lane Plumbing',
    url: 'https://www.example.org',
    description: 'Harbor Lane Plumbing repairs and installs residential plumbing.',
    phone: '+1-202-555-0100',
    address: { locality: 'Exampleton', region: 'EX' },
    areaServed: ['Exampleton', 'Sample Heights'],
    hours: ['Mo-Fr 08:00-17:00'],
  },
  services: [{ name: 'Water heater replacement', description: 'Replace tank water heaters.' }],
  pages: [{ path: '/' }, { path: '/services' }],
};
