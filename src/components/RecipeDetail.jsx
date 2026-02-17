import React from 'react';
import { Clock, X, ChefHat } from 'lucide-react';

const RecipeDetail = ({ recipe, onClose }) => {
    if (!recipe) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col relative animate-in zoom-in-95 duration-200">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white text-gray-600 hover:text-gray-900 z-10 transition-colors"
                >
                    <X size={20} />
                </button>

                {/* Header Image */}
                <div className="h-56 relative shrink-0">
                    <img
                        src={recipe.image}
                        alt={recipe.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h2 className="text-2xl font-bold mb-1">{recipe.title}</h2>
                        <div className="flex items-center gap-4 text-sm font-medium">
                            <span className="flex items-center gap-1.5 bg-black/30 px-2 py-1 rounded-lg backdrop-blur-md">
                                <Clock size={14} />
                                {recipe.time}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        {recipe.description}
                    </p>

                    <div className="mb-8">
                        <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2 justify-between">
                            <div className="flex items-center gap-2">
                                <span className="w-1 h-5 bg-orange-500 rounded-full"></span>
                                材料
                            </div>
                            {recipe.servings && (
                                <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-lg">
                                    {recipe.servings}
                                </span>
                            )}
                        </h3>

                        {recipe.materials ? (
                            <ul className="space-y-2">
                                {recipe.materials.map((item, idx) => (
                                    <li key={idx} className="flex items-center justify-between text-gray-700 bg-gray-50 px-3 py-2 rounded-lg text-sm">
                                        <span className="flex items-center gap-2 font-medium">
                                            <span className="w-1.5 h-1.5 bg-orange-300 rounded-full"></span>
                                            {item.name}
                                        </span>
                                        <span className="text-gray-500">{item.amount}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <ul className="grid grid-cols-2 gap-2">
                                {recipe.ingredients.map((ing, idx) => (
                                    <li key={idx} className="flex items-center gap-2 text-gray-700 bg-gray-50 px-3 py-2 rounded-lg text-sm">
                                        <span className="w-1.5 h-1.5 bg-orange-300 rounded-full"></span>
                                        {ing}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                            <span className="w-1 h-5 bg-orange-500 rounded-full"></span>
                            作り方
                        </h3>
                        <div className="space-y-4">
                            {recipe.steps && recipe.steps.map((step, idx) => (
                                <div key={idx} className="flex gap-4">
                                    <div className="flex-shrink-0 w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold text-sm mt-0.5">
                                        {idx + 1}
                                    </div>
                                    <p className="text-gray-700 leading-relaxed text-sm pt-0.5">
                                        {step}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer Action */}
                <div className="p-4 border-t border-gray-100 bg-gray-50 shrink-0">
                    <button
                        onClick={onClose}
                        className="w-full py-3 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-700 transition-colors"
                    >
                        閉じる
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RecipeDetail;
