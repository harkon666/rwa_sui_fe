import React from 'react';
import { CheckCircle, Eye, TrendingUp } from 'lucide-react';
import { nfts, brands, collections } from '@/data/mockData';
import { MintNFTDialog } from '../dialogs/MintNFT';
import { useNetworkVariable } from '@/networkConfig';
import { useGetMyCollection } from '@/hooks/useGetMyCollection';
import { useGetUnclaimedNfts } from '@/hooks/useMyGetUnclaimedNFT';

const Collection: React.FC = () => {
  const platformId = useNetworkVariable("platformId");
  const { data } = useGetMyCollection(platformId)
  const { nfts, refetch } = useGetUnclaimedNfts(data?.id || "")

  if (!data?.id) return null;
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">My Collections</h1>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{data?.name}</h1>
          <p className="text-lg text-gray-600">{data?.description}</p>
          <MintNFTDialog id={data?.id} refetch={refetch} />
        </div>

        {/* Collection Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {nfts.map((collection) => {
            
            return (
              <div key={collection.nftId} className="bg-white p-6 rounded-2xl shadow-sm">
                <div className="flex flex-col space-x-3 mb-4">
                  <img 
                    src={collection.imageUrl} 
                    alt={collection.name}
                    className="rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-gray-800">{collection.name}</h3>
                    <h3 className="text-gray-800">{collection.description}</h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Collection;