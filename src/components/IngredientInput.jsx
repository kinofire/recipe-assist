import React from 'react';
import { X, Check } from 'lucide-react';

const INGREDIENT_CATEGORIES = {
    '野菜': [
        'トマト', '玉ねぎ', '人参', 'じゃがいも', 'キャベツ', 'きゅうり',
        '長ネギ', 'ほうれん草', 'もやし', 'ナス', 'ピーマン', 'ブロッコリー', '大根', '白菜'
    ],
    '肉・魚・卵・豆腐': [
        '鶏肉', '豚肉', '牛肉', 'ひき肉', 'ハム', 'ベーコン', 'ソーセージ',
        '卵', '豆腐', '鮭', 'サバ', 'ツナ缶'
    ],
    '主食・その他': [
        'ご飯', 'パスタ', 'うどん', '食パン', 'チーズ', '牛乳', '納豆', 'キムチ'
    ]
};

const IngredientInput = ({ ingredients, onAdd, onRemove }) => {

    const toggleIngredient = (ing) => {
        if (ingredients.includes(ing)) {
            onRemove(ing);
        } else {
            onAdd(ing);
        }
    };

    return (
        <div className="w-full">
            <div className="mb-6 space-y-6">
                {Object.entries(INGREDIENT_CATEGORIES).map(([category, items]) => (
                    <div key={category}>
                        <h3 className="text-sm font-bold text-gray-500 mb-3 flex items-center gap-2">
                            <span className="w-1 h-4 bg-orange-400 rounded-full"></span>
                            {category}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {items.map((ing) => {
                                const isSelected = ingredients.includes(ing);
                                return (
                                    <button
                                        key={ing}
                                        onClick={() => toggleIngredient(ing)}
                                        className={`
                      px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 border
                      ${isSelected
                                                ? 'bg-orange-500 text-white border-orange-500 shadow-md transform scale-105'
                                                : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300 hover:bg-orange-50'}
                    `}
                                    >
                                        <span className="flex items-center gap-1.5">
                                            {isSelected && <Check size={14} className="stroke-[3]" />}
                                            {ing}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Selected Ingredients Summary */}
            <div className="p-4 bg-orange-50 rounded-xl border border-orange-100 mb-4 transition-all duration-300">
                <h4 className="text-xs font-bold text-orange-600 mb-2 uppercase tracking-wider">
                    選択中の食材 ({ingredients.length})
                </h4>
                {ingredients.length === 0 ? (
                    <p className="text-sm text-gray-400">上のリストから食材を選んでください</p>
                ) : (
                    <div className="flex flex-wrap gap-2">
                        {ingredients.map((ing, index) => (
                            <span
                                key={index}
                                className="inline-flex items-center px-2.5 py-1 rounded-lg text-sm bg-white text-orange-700 border border-orange-200 shadow-sm animate-in zoom-in duration-200"
                            >
                                {ing}
                                <button
                                    onClick={() => onRemove(ing)}
                                    className="ml-1.5 p-0.5 hover:bg-orange-100 rounded-full text-orange-400 hover:text-orange-600 transition-colors"
                                >
                                    <X size={12} />
                                </button>
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default IngredientInput;
