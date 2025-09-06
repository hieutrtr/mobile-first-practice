/**
 * Mock Product Data for E-Commerce Example
 * Provides realistic product data for testing and demonstration
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  features: string[];
  specifications: Record<string, string>;
  brand: string;
  tags: string[];
}

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-canceling wireless headphones with 30-hour battery life and superior sound quality.',
    price: 199.99,
    originalPrice: 249.99,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400'
    ],
    category: 'Electronics',
    rating: 4.5,
    reviewCount: 1284,
    inStock: true,
    features: [
      'Active Noise Cancellation',
      '30-hour battery life',
      'Quick charge (5 min = 3 hours)',
      'Premium sound quality',
      'Comfortable over-ear design'
    ],
    specifications: {
      'Battery Life': '30 hours',
      'Charging Time': '2 hours',
      'Weight': '250g',
      'Connectivity': 'Bluetooth 5.0',
      'Range': '10 meters'
    },
    brand: 'SoundMax',
    tags: ['wireless', 'bluetooth', 'noise-canceling', 'premium']
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking with heart rate monitoring, GPS, and 7-day battery life.',
    price: 299.99,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400',
      'https://images.unsplash.com/photo-1579586337278-3f436f25d4d2?w=400'
    ],
    category: 'Wearables',
    rating: 4.3,
    reviewCount: 892,
    inStock: true,
    features: [
      'Heart rate monitoring',
      'GPS tracking',
      '7-day battery life',
      'Water resistant (50m)',
      'Sleep tracking',
      'Smart notifications'
    ],
    specifications: {
      'Battery Life': '7 days',
      'Water Resistance': '50 meters',
      'Display': '1.4" AMOLED',
      'Sensors': 'Heart rate, GPS, Accelerometer',
      'Compatibility': 'iOS & Android'
    },
    brand: 'FitTech',
    tags: ['fitness', 'smartwatch', 'health', 'gps']
  },
  {
    id: '3',
    name: 'Portable Phone Charger',
    description: 'High-capacity 20000mAh power bank with fast charging and multiple ports.',
    price: 49.99,
    originalPrice: 69.99,
    images: [
      'https://images.unsplash.com/photo-1609592807905-4c29c8b0b3a0?w=400',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400'
    ],
    category: 'Accessories',
    rating: 4.7,
    reviewCount: 2156,
    inStock: true,
    features: [
      '20000mAh capacity',
      'Fast charging (18W)',
      '3 USB ports',
      'LED battery indicator',
      'Compact design',
      'Universal compatibility'
    ],
    specifications: {
      'Capacity': '20000mAh',
      'Output': '18W',
      'Ports': '3 USB-A, 1 USB-C',
      'Weight': '400g',
      'Dimensions': '15 x 7 x 2 cm'
    },
    brand: 'PowerMax',
    tags: ['charger', 'power-bank', 'portable', 'fast-charging']
  },
  {
    id: '4',
    name: 'Wireless Gaming Mouse',
    description: 'High-precision gaming mouse with customizable RGB lighting and ultra-low latency.',
    price: 79.99,
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
      'https://images.unsplash.com/photo-1601445638532-3c6f6c3aa1d6?w=400',
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'
    ],
    category: 'Gaming',
    rating: 4.6,
    reviewCount: 743,
    inStock: true,
    features: [
      '16000 DPI sensor',
      'RGB lighting',
      'Wireless connectivity',
      'Programmable buttons',
      'Ergonomic design',
      '50-hour battery life'
    ],
    specifications: {
      'DPI': '16000',
      'Battery Life': '50 hours',
      'Connectivity': '2.4GHz wireless',
      'Buttons': '6 programmable',
      'Weight': '95g'
    },
    brand: 'GamePro',
    tags: ['gaming', 'wireless', 'rgb', 'precision']
  },
  {
    id: '5',
    name: 'Bluetooth Speaker',
    description: 'Portable waterproof speaker with 360-degree sound and 12-hour battery life.',
    price: 89.99,
    originalPrice: 119.99,
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400'
    ],
    category: 'Audio',
    rating: 4.4,
    reviewCount: 1567,
    inStock: true,
    features: [
      '360-degree sound',
      'Waterproof (IPX7)',
      '12-hour battery',
      'Bluetooth 5.0',
      'Voice assistant',
      'Party mode'
    ],
    specifications: {
      'Battery Life': '12 hours',
      'Water Resistance': 'IPX7',
      'Connectivity': 'Bluetooth 5.0',
      'Range': '30 meters',
      'Weight': '600g'
    },
    brand: 'SoundWave',
    tags: ['speaker', 'bluetooth', 'waterproof', 'portable']
  }
];

export const categories = [
  { id: 'electronics', name: 'Electronics', count: 45 },
  { id: 'wearables', name: 'Wearables', count: 23 },
  { id: 'accessories', name: 'Accessories', count: 67 },
  { id: 'gaming', name: 'Gaming', count: 34 },
  { id: 'audio', name: 'Audio', count: 28 }
];

export const getProductsByCategory = (categoryId: string): Product[] => {
  return mockProducts.filter(product => 
    product.category.toLowerCase() === categoryId.toLowerCase()
  );
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return mockProducts.filter(product =>
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.brand.toLowerCase().includes(lowercaseQuery) ||
    product.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};
