import React from 'react';

const Footer = () => {
    return (
        <footer className="mt-auto py-8 text-center text-xs text-gray-400 border-t border-gray-100">
            <p>&copy; {new Date().getFullYear()} 献立アシスト</p>
            <p className="mt-1">冷蔵庫の余り物から美味しいご飯を</p>
        </footer>
    );
};

export default Footer;
