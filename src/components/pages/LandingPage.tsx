import React from 'react';
import { CheckCircle, Zap, Shield, Globe, ArrowRight } from 'lucide-react';
import { brands } from '@/data/mockData';
import { ConnectButton } from '@mysten/dapp-kit';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">
            Real World Assets
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-purple-700">
              {' '}on Blockchain
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Transform your brand's physical assets into verified digital NFTs. 
            Connect with customers through authenticated blockchain technology.
          </p>
          <ConnectButton style={{ color: "white"}} className="bg-gradient-to-r from-blue-700 to-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 flex items-center mx-auto space-x-2 cursor-pointer" />
          {/* <button className="bg-gradient-to-r from-blue-700 to-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 flex items-center mx-auto space-x-2">
            <span>Register Your Brand</span>
            <ArrowRight className="w-5 h-5" />
          </button> */}
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <Zap className="w-12 h-12 text-blue-700 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-3">Instant Verification</h3>
            <p className="text-gray-600">Blockchain-powered authentication ensures your assets are genuine and traceable.</p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <Shield className="w-12 h-12 text-purple-700 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-3">Secure Ownership</h3>
            <p className="text-gray-600">Immutable ownership records protected by advanced cryptographic security.</p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <Globe className="w-12 h-12 text-blue-700 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-3">Global Reach</h3>
            <p className="text-gray-600">Connect with customers worldwide through our decentralized platform.</p>
          </div>
        </div>
      </section>

      {/* Verified Brands Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Verified Brands</h2>
          <p className="text-lg text-gray-600">Trusted brands already tokenizing their real-world assets</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {brands.map((brand) => (
            <div key={brand.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-start justify-between mb-4">
                <img 
                  src={brand.logo} 
                  alt={brand.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                {brand.verified && (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                )}
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-700 transition-colors">
                {brand.name}
              </h3>
              <p className="text-gray-600 mb-4">{brand.description}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-600 font-medium">✓ Verified</span>
                <button className="text-blue-700 hover:text-purple-700 font-medium text-sm transition-colors">
                  View Collection →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-700 to-purple-700 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Tokenize Your Assets?</h2>
          <p className="text-xl mb-8 opacity-90">Join leading brands in the blockchain revolution</p>
          <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300">
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;