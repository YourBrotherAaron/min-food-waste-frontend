import { FaAngleUp } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";

import { useNavigate } from "react-router-dom";


import { useState } from 'react'
import './RecipesPage.css'
import type { RecipeResponse } from '../../@types/recipe'
import RecipesSection from './RecipesSection';
import SearchBar from '../../components/search-bar/SearchBar';

function GenerateRecipesPage() {
    const [selectedRecipes, setSelectedRecipes] = useState<RecipeResponse[]>([]);
    const maxSelectableRecipes = 7;

    const [panelOpen, setPanelOpen] = useState<boolean>(true);

    function handleToggleSelect(recipe: RecipeResponse) {
        setSelectedRecipes((current) => {
            const alreadySelected = current.some((r) => r.id === recipe.id);

            if (alreadySelected) {
                return current.filter((r) => r.id !== recipe.id);
            }

            if (current.length >= 7) {
                return current;
            }

            return [...current, recipe];
        });
    }

    function handlePanelOpen(){
      setPanelOpen(!panelOpen)
    }

    function handleMakeWeekPlan(){
      const recipeIds = selectedRecipes.map((recipe) => recipe.id.toString())

      navigate('/grocery-overview', {
        state: { recipeIds }
      })
    }

    const navigate = useNavigate();

  return (
    <div className="recipes-page">
      <SearchBar />

      <div className='selected-recipes-panel'>
        <div className='selected-recipes-panel-header'>
          <button
            onClick={handlePanelOpen}
            className="icon-button"
          >
            {panelOpen ? (
              <FaAngleDown/>
            ) : (
              <FaAngleUp/>  
            )}
          </button>
          <p>({selectedRecipes.length}/{maxSelectableRecipes}) recipes selected</p>
        </div>

        {panelOpen && selectedRecipes.length > 0 && (
          <>
          <div className='selected-recipes-panel-content'>
            <div className="selected-recipe-list">
              {selectedRecipes.map((recipe) => (
                <div key={recipe.id} className="selected-recipe-list-item">
                  <p className="list-item-text">{recipe.title}</p>
                  <button
                    type='button'
                    className='btn-remove'
                    onClick={() => handleToggleSelect(recipe)}
                  >
                    remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className='selecter-recipes-panel-generate-button'>
            <button
              className="generate-weekplan-button"
              onClick={handleMakeWeekPlan}
            >
              Make weekplan
            </button>
          </div>
          </>
        )}
      </div>

      <RecipesSection
        selectable={true}
        selectedRecipeIds={selectedRecipes.map((recipe) => recipe.id)}
        onToggleSelect={handleToggleSelect}
        maxSelected={maxSelectableRecipes}
      />
    </div>
  )
}

export default GenerateRecipesPage