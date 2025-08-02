import React from 'react';
import { Cuboid as Cube, Home, Grid3X3, Gift } from 'lucide-react';
import { Link } from "react-router";

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  const navItems = [
    { id: '/', label: 'Home', icon: Home },
    { id: '/collection', label: 'Collection', icon: Grid3X3 },
    { id: '/my-collection', label: 'My Collection', icon: Grid3X3 },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Cube className="w-8 h-8 text-blue-700" />
            <span className="text-xl font-bold text-gray-800">RWA Maker</span>
          </div>
          
          <div className="flex space-x-8">
            {navItems.map(({ id, label, icon: Icon }) => (
              <Link
                key={id}
                to={id}
                onClick={() => onPageChange(id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                  currentPage === id
                    ? 'bg-blue-700 text-white shadow-lg'
                    : 'text-gray-600 hover:text-blue-700 hover:bg-blue-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;