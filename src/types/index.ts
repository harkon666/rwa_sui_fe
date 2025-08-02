export interface Brand {
  id: string;
  name: string;
  description: string;
  logo: string;
  verified: boolean;
}

export interface NFT {
  id: string;
  name: string;
  description: string;
  image: string;
  brandId: string;
  price: number;
  available: boolean;
  claimed: boolean;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  brandId: string;
  totalNFTs: number;
  floorPrice: number;
  volume: number;
}