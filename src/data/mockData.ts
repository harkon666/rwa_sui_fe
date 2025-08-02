import { Brand, NFT, Collection } from '../types';

export const brands: Brand[] = [
  {
    id: '1',
    name: 'Tesla Motors',
    description: 'Revolutionary electric vehicles and clean energy solutions',
    logo: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=400',
    verified: true
  },
  {
    id: '2',
    name: 'Nike Sports',
    description: 'Premium athletic wear and sports equipment',
    logo: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
    verified: true
  },
  {
    id: '3',
    name: 'Rolex Timepieces',
    description: 'Luxury Swiss watches and precision timepieces',
    logo: 'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
    verified: true
  }
];

export const collections: Collection[] = [
  {
    id: '1',
    name: 'Tesla Digital Assets',
    description: 'Digital representation of Tesla vehicles and innovations',
    brandId: '1',
    totalNFTs: 1000,
    floorPrice: 0.5,
    volume: 125.7
  },
  {
    id: '2',
    name: 'Nike Collectibles',
    description: 'Exclusive digital sneakers and athletic gear',
    brandId: '2',
    totalNFTs: 800,
    floorPrice: 0.3,
    volume: 89.2
  }
];

export const nfts: NFT[] = [
  {
    id: '1',
    name: 'Tesla Model S Digital',
    description: 'Digital twin of the iconic Tesla Model S',
    image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=600',
    brandId: '1',
    price: 0.8,
    available: true,
    claimed: false,
    rarity: 'Epic'
  },
  {
    id: '2',
    name: 'Nike Air Max Genesis',
    description: 'Limited edition digital sneaker collection',
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600',
    brandId: '2',
    price: 0.4,
    available: false,
    claimed: true,
    rarity: 'Rare'
  },
  {
    id: '3',
    name: 'Tesla Cybertruck NFT',
    description: 'Futuristic digital representation of Cybertruck',
    image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=600',
    brandId: '1',
    price: 1.2,
    available: true,
    claimed: false,
    rarity: 'Legendary'
  },
  {
    id: '4',
    name: 'Rolex Submariner Digital',
    description: 'Digital luxury timepiece with blockchain verification',
    image: 'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=600',
    brandId: '3',
    price: 2.5,
    available: false,
    claimed: false,
    rarity: 'Legendary'
  }
];