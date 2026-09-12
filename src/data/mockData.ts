export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  images: string[];
  category: string;
  description: string;
}

export const mockCategories: Category[] = [
  {
    id: 'pure-silk-gadwal',
    name: 'PURE SILK GADWAL',
    image: 'https://loremflickr.com/1200/1600/saree,silk?lock=100'
  },
  {
    id: 'semi-silk-gadwal',
    name: 'SEMI-SILK GADWAL',
    image: 'https://loremflickr.com/1200/1600/saree,silk?lock=101'
  },
  {
    id: 'cotton-gadwal',
    name: 'COTTON GADWAL',
    image: 'https://loremflickr.com/1200/1600/saree,cotton?lock=102'
  },
  {
    id: 'gadwal-sico',
    name: 'GADWAL SICO',
    image: 'https://loremflickr.com/1200/1600/saree,fabric?lock=103'
  },
  {
    id: 'handloom-dupattas',
    name: 'HANDLOOM DUPATTAS',
    image: 'https://loremflickr.com/1200/1600/saree,border?lock=104'
  },
  {
    id: 'handloom-sarees',
    name: 'HANDLOOM SAREES',
    image: 'https://loremflickr.com/1200/1600/saree,india?lock=105'
  }
];

export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'ROYAL BLUE PURE SILK GADWAL',
    brand: 'Surya Teja Handlooms',
    price: 24500,
    image: 'https://loremflickr.com/800/1067/saree,silk?lock=10',
    images: [
      'https://loremflickr.com/800/1067/saree,silk?lock=10',
      'https://loremflickr.com/800/1067/saree,silk?lock=11',
      'https://loremflickr.com/800/1067/saree,silk?lock=12',
      'https://loremflickr.com/800/1067/saree,silk?lock=13'
    ],
    category: 'pure-silk-gadwal',
    description: 'Exquisite handwoven pure silk Gadwal saree with rich contrast zari border and grand pallu, perfect for weddings and festive occasions.'
  },
  {
    id: 'p2',
    name: 'CLASSIC MAROON SEMI-SILK SAREE',
    brand: 'Surya Teja Handlooms',
    price: 8200,
    image: 'https://loremflickr.com/800/1067/saree,silk?lock=20',
    images: [
      'https://loremflickr.com/800/1067/saree,silk?lock=20',
      'https://loremflickr.com/800/1067/saree,silk?lock=21',
      'https://loremflickr.com/800/1067/saree,silk?lock=22'
    ],
    category: 'semi-silk-gadwal',
    description: 'Elegant maroon semi-silk Gadwal saree featuring intricate motifs and a lightweight feel for comfortable all-day wear.'
  },
  {
    id: 'p3',
    name: 'MUSTARD YELLOW COTTON GADWAL',
    brand: 'Surya Teja Handlooms',
    price: 4500,
    image: 'https://loremflickr.com/800/1067/saree,cotton?lock=30',
    images: [
      'https://loremflickr.com/800/1067/saree,cotton?lock=30',
      'https://loremflickr.com/800/1067/saree,cotton?lock=31',
      'https://loremflickr.com/800/1067/saree,cotton?lock=32',
      'https://loremflickr.com/800/1067/saree,cotton?lock=33'
    ],
    category: 'cotton-gadwal',
    description: 'Pure cotton Gadwal saree with a traditional silk border. Highly breathable and perfect for summer festivities.'
  },
  {
    id: 'p4',
    name: 'EMERALD GREEN GADWAL SICO',
    brand: 'Surya Teja Handlooms',
    price: 6100,
    image: 'https://loremflickr.com/800/1067/saree,fabric?lock=40',
    images: [
      'https://loremflickr.com/800/1067/saree,fabric?lock=40',
      'https://loremflickr.com/800/1067/saree,fabric?lock=41',
      'https://loremflickr.com/800/1067/saree,fabric?lock=42'
    ],
    category: 'gadwal-sico',
    description: 'A beautiful blend of silk and cotton (Sico), featuring an emerald green body with a contrasting temple border.'
  },
  {
    id: 'p5',
    name: 'HANDWOVEN ZARI DUPATTA',
    brand: 'Surya Teja Handlooms',
    price: 3200,
    image: 'https://loremflickr.com/800/1067/saree,border?lock=50',
    images: [
      'https://loremflickr.com/800/1067/saree,border?lock=50',
      'https://loremflickr.com/800/1067/saree,border?lock=51',
      'https://loremflickr.com/800/1067/saree,border?lock=52'
    ],
    category: 'handloom-dupattas',
    description: 'Rich handloom dupatta adorned with pure zari work. Pairs beautifully with traditional kurtas and lehengas.'
  },
  {
    id: 'p6',
    name: 'TRADITIONAL KANCHI BORDER HANDLOOM',
    brand: 'Surya Teja Handlooms',
    price: 18500,
    image: 'https://loremflickr.com/800/1067/saree,india?lock=60',
    images: [
      'https://loremflickr.com/800/1067/saree,india?lock=60',
      'https://loremflickr.com/800/1067/saree,india?lock=61',
      'https://loremflickr.com/800/1067/saree,india?lock=62',
      'https://loremflickr.com/800/1067/saree,india?lock=63'
    ],
    category: 'handloom-sarees',
    description: 'Authentic handloom saree featuring a heavy Kanchi-style border and traditional weaving techniques passed down through generations.'
  },
  {
    id: 'p7',
    name: 'MAGENTA PURE SILK BRIDAL SAREE',
    brand: 'Surya Teja Handlooms',
    price: 28500,
    image: 'https://loremflickr.com/800/1067/saree,silk?lock=70',
    images: [
      'https://loremflickr.com/800/1067/saree,silk?lock=70',
      'https://loremflickr.com/800/1067/saree,silk?lock=71',
      'https://loremflickr.com/800/1067/saree,silk?lock=72'
    ],
    category: 'pure-silk-gadwal',
    description: 'Stunning bridal Gadwal silk saree in a rich magenta hue, complete with elaborate gold zari buttas.'
  },
  {
    id: 'p8',
    name: 'PASTEL PINK SEMI-SILK GADWAL',
    brand: 'Surya Teja Handlooms',
    price: 7500,
    image: 'https://loremflickr.com/800/1067/saree,silk?lock=80',
    images: [
      'https://loremflickr.com/800/1067/saree,silk?lock=80',
      'https://loremflickr.com/800/1067/saree,silk?lock=81',
      'https://loremflickr.com/800/1067/saree,silk?lock=82'
    ],
    category: 'semi-silk-gadwal',
    description: 'Soft pastel pink semi-silk saree designed for a modern, graceful look while retaining traditional aesthetics.'
  },
  {
    id: 'p9',
    name: 'OFF-WHITE COTTON GADWAL WITH RED BORDER',
    brand: 'Surya Teja Handlooms',
    price: 4800,
    image: 'https://loremflickr.com/800/1067/saree,cotton?lock=90',
    images: [
      'https://loremflickr.com/800/1067/saree,cotton?lock=90',
      'https://loremflickr.com/800/1067/saree,cotton?lock=91',
      'https://loremflickr.com/800/1067/saree,cotton?lock=92'
    ],
    category: 'cotton-gadwal',
    description: 'A classic off-white cotton body paired with a striking red silk border. A timeless combination for any pooja.'
  },
  {
    id: 'p10',
    name: 'PEACOCK BLUE GADWAL SICO',
    brand: 'Surya Teja Handlooms',
    price: 6800,
    image: 'https://loremflickr.com/800/1067/saree,fabric?lock=110',
    images: [
      'https://loremflickr.com/800/1067/saree,fabric?lock=110',
      'https://loremflickr.com/800/1067/saree,fabric?lock=111',
      'https://loremflickr.com/800/1067/saree,fabric?lock=112',
      'https://loremflickr.com/800/1067/saree,fabric?lock=113'
    ],
    category: 'gadwal-sico',
    description: 'Vibrant peacock blue Sico saree featuring a unique dual-tone effect and elegant zari detailing.'
  },
  {
    id: 'p11',
    name: 'WOVEN SILK DUPATTA',
    brand: 'Surya Teja Handlooms',
    price: 3800,
    image: 'https://loremflickr.com/800/1067/saree,border?lock=120',
    images: [
      'https://loremflickr.com/800/1067/saree,border?lock=120',
      'https://loremflickr.com/800/1067/saree,border?lock=121',
      'https://loremflickr.com/800/1067/saree,border?lock=122'
    ],
    category: 'handloom-dupattas',
    description: 'Premium woven silk dupatta with exquisite traditional motifs, adding grace to any ethnic ensemble.'
  },
  {
    id: 'p12',
    name: 'HEAVY BROCADE HANDLOOM SAREE',
    brand: 'Surya Teja Handlooms',
    price: 22000,
    image: 'https://loremflickr.com/800/1067/saree,india?lock=130',
    images: [
      'https://loremflickr.com/800/1067/saree,india?lock=130',
      'https://loremflickr.com/800/1067/saree,india?lock=131',
      'https://loremflickr.com/800/1067/saree,india?lock=132',
      'https://loremflickr.com/800/1067/saree,india?lock=133'
    ],
    category: 'handloom-sarees',
    description: 'Opulent handloom saree with heavy brocade work throughout the body, crafted for the most special occasions.'
  }
];

export const allMockProducts = [...mockProducts, ...mockProducts.map(p => ({...p, id: p.id + '-2', name: p.name + ' (Variant)'}))];
