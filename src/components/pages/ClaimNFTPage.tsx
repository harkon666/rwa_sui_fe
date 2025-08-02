import React, { useState } from 'react';
import { Gift, Loader } from 'lucide-react';
import { useSearchParams } from 'react-router';
import { useGetBrandDetail } from '@/hooks/useGetBrandDetail';
import { useClaimNFT } from '@/hooks/useClaimNFT';

const ClaimNFT: React.FC = () => {
  const { isPending: isLoading, mutate } = useClaimNFT();
  const [searchParams] = useSearchParams();
  const objectId = searchParams.get("objectId")
  const { data } = useGetBrandDetail(objectId)
  console.log(data)
  const [searchId, setSearchId] = useState('');

  const handleClaim = async () => {
    if (!searchId.trim()) return;
    mutate([
      {
        collectionId: objectId,
        code: searchId
      },
      () => {
        // Reset form on success
        setSearchId("")
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Gift className="w-12 h-12 text-blue-700 mr-3" />
            <h1 className="text-4xl font-bold text-gray-800">Claim NFT</h1>
          </div>
          <div className="flex items-center justify-center mb-4 gap-2">
            <span>Brand Name :</span>
            <span className="font-bold">{data?.name}</span>
          </div>
          <p className="text-lg text-gray-600">Enter Code to claim</p>
        </div>

        {/* Search Section */}
        <div className="bg-white p-8 rounded-2xl shadow-sm mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Enter Code</h2>
          
          <div className="flex space-x-4 mb-6">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Enter Secret Code..."
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button 
              onClick={handleClaim}
              disabled={isLoading || !searchId.trim()}
              className="bg-blue-700 cursor-pointer text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isLoading ? <Loader className="w-5 h-5 animate-spin" /> : null}
              <span>{isLoading ? 'claiming...' : 'Claim'}</span>
            </button>
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-blue-50 p-6 rounded-xl mt-8">
          <h3 className="font-bold text-gray-800 mb-2">How to Claim</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <p>• Enter your NFT Code</p>
            <p>• Make sure if the NFT is available for claiming</p>
            <p>• Click "Claim NFT" if available</p>
            <p>• Already claimed NFTs cannot be claimed again</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClaimNFT;