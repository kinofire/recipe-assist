import React from 'react';
import RecipeCard from './RecipeCard';

const RecipeList = ({ recipes, userIngredients, onSelectRecipe }) => {
    if (recipes.length === 0) {
        return (
            <div className="text-center py-10 bg-white rounded-2xl shadow-sm">
                <p className="text-gray-400">
                    該当するレシピが見つかりませんでした。<br />
                    食材を追加するか、別の食材を試してみてください。
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recipes.map((match) => (
                <RecipeCard
                    key={match.recipe.id}
                    recipe={match.recipe}
                    matchedIngredients={match.matched}
                    missingIngredients={match.missing}
                    onClick={() => onSelectRecipe(match.recipe)}
                />
            ))}
        </div>
    );
};

export default RecipeList;
