import React from 'react';
import { Clock } from 'lucide-react';

const RecipeCard = ({ recipe, matchedIngredients, missingIngredients, onClick }) => {
    return (
        <div
            onClick={onClick}
            className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer active:scale-95"
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded-md text-xs flex items-center gap-1 backdrop-blur-sm">
                    <Clock size={12} />
                    {recipe.time}
                </div>
            </div>
            <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800 mb-1 flex items-center justify-between">
                    {recipe.title}
                    {/* Arrow icon can go here if needed */}
                </h3>
                <p className="text-gray-500 text-sm mb-3 line-clamp-2">{recipe.description}</p>

                <div className="space-y-2">
                    <div>
                        <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                            あるもの ({matchedIngredients.length})
                        </span>
                        <p className="text-xs text-gray-600 mt-1 pl-1 truncate">
                            {matchedIngredients.join('、')}
                        </p>
                    </div>
                    {missingIngredients.length > 0 && (
                        <div>
                            <span className="text-xs font-semibold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
                                足りない ({missingIngredients.length})
                            </span>
                            <p className="text-xs text-gray-400 mt-1 pl-1 truncate">
                                {missingIngredients.join('、')}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;
