import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import IngredientInput from './components/IngredientInput';
import RecipeList from './components/RecipeList';
import RecipeDetail from './components/RecipeDetail';
import AdBanner from './components/AdBanner';
import { mockRecipes } from './data/mockRecipes';

function App() {
  const [ingredients, setIngredients] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const addIngredient = (ingredient) => {
    if (!ingredients.includes(ingredient)) {
      setIngredients([...ingredients, ingredient]);
    }
  };

  const removeIngredient = (ingredientToRemove) => {
    setIngredients(ingredients.filter(i => i !== ingredientToRemove));
  };

  // Logic to find matching recipes
  const suggestedRecipes = mockRecipes.map(recipe => {
    const matched = recipe.ingredients.filter(i => ingredients.includes(i));
    const missing = recipe.ingredients.filter(i => !ingredients.includes(i));
    return {
      recipe,
      matched,
      missing,
      matchCount: matched.length,
    };
  })
    .filter(item => item.matchCount > 0) // Only show recipes with at least 1 matching ingredient
    .sort((a, b) => b.matchCount - a.matchCount); // Sort by number of matches

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans flex flex-col">
      <Header />

      {/* Recipe Detail Modal */}
      <RecipeDetail
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />

      <main className="max-w-md mx-auto px-4 py-6 flex-grow w-full">
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold mb-2 text-center text-gray-700">何が冷蔵庫にありますか？</h2>
          <p className="text-center text-gray-500 text-sm mb-6">
            食材を入力して、今日の献立を<br />
            AIと一緒に考えましょう！
          </p>

          <IngredientInput
            ingredients={ingredients}
            onAdd={addIngredient}
            onRemove={removeIngredient}
          />
        </div>

        {/* 広告エリア1 */}
        <AdBanner slotId="1234567890" />

        {ingredients.length > 0 && (
          <div className="mb-6 animate-in slide-in-from-bottom-5 duration-500">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span>おすすめの献立</span>
              <span className="text-sm font-normal text-gray-500 bg-gray-200 px-2 py-0.5 rounded-full">{suggestedRecipes.length}件</span>
            </h2>
            <RecipeList
              recipes={suggestedRecipes}
              userIngredients={ingredients}
              onSelectRecipe={setSelectedRecipe}
            />
          </div>
        )}

        {/* 広告エリア2 */}
        <AdBanner slotId="0987654321" />

      </main>

      <Footer />
    </div>
  );
}

export default App;
