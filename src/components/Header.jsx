import React from 'react';
import { Utensils } from 'lucide-react';

const Header = () => {
    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="bg-orange-500 p-1.5 rounded-lg text-white shadow-sm">
                        <Utensils size={20} />
                    </div>
                    <h1 className="text-xl font-bold text-gray-800 tracking-tight">献立アシスト</h1>
                </div>
                {/* Placeholder for future menu or user icon */}
                {/* <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
          <Menu size={20} />
        </button> */}
            </div>
        </header>
    );
};

export default Header;
