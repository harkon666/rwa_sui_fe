import React from 'react';
import { Car, CheckCircle } from 'lucide-react';
import { brands, collections } from '@/data/mockData';
import { CreateCollectionDialog } from '../dialogs/CreateCollection';
import { useNetworkVariable } from '@/networkConfig';
import { useGetAllBrandCollections } from '@/hooks/useGetAllBrandCollections';
import { useGetCollectionDetails } from '@/hooks/useGetCollectionDetail';
import { Link } from 'react-router';


const Card: React.FC<{ collection: any, platformId: string }> = ({ collection, platformId }) => {
  const { data } = useGetCollectionDetails(platformId, collection.brandAddress)
  return (
    <Link to={`/claim-nft?objectId=${data?.id}`}>
      <div key={collection.id} className="bg-white p-6 rounded-2xl shadow-sm cursor-pointer">
        <div className="flex items-center space-x-3 mb-4">
          <div>
            <h3 className="font-bold text-gray-800">{data?.name}</h3>
            <div className="flex items-center space-x-1">
              <span className="text-sm text-gray-600">{data?.description}</span>
            </div>
            <div className="flex items-center space-x-1 break-all">
              <span className="text-sm text-gray-600">{collection?.brandAddress}</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-700">{collection.totalNFTs}</div>
            <div className="text-xs text-gray-600">Total NFTs</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-700">{data?.unclaimedNfts}</div>
          </div>
        </div>
      </div>
    </Link>
  )
}

const Collection: React.FC = () => {
  const platformId = useNetworkVariable("platformId");
  const { data } = useGetAllBrandCollections(platformId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">NFT Collections</h1>
          <p className="text-lg text-gray-600">Discover verified real-world asset NFTs from premium brands</p>
          <CreateCollectionDialog id={platformId}/>
        </div>

        {/* Collection Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {data.map((collection) => {
            return (
              <Card platformId={platformId} collection={collection} />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Collection;