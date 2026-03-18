import { FaAngleUp } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";

import { useState } from 'react'
import { Link } from "react-router-dom";


import { useWeekPlanStore } from "../../stores/weekPlanStore";

import RecipesSection from './RecipesSection';
import SearchBar from '../../components/search-bar/SearchBar';

import './RecipesPage.css'

function GenerateRecipesPage() {
    const [panelOpen, setPanelOpen] = useState<boolean>(true);

    const selectedRecipes = useWeekPlanStore((state) => state.selectedRecipes);
    const maxSelectableRecipes = useWeekPlanStore((state) => state.maxSelectableRecipes);
    const removeRecipe = useWeekPlanStore((state) => state.removeRecipe);

    function handlePanelOpen(){
      setPanelOpen(!panelOpen)
    }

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
                    onClick={() => removeRecipe(recipe.id)}
                  >
                    remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className='selected-recipes-panel-generate-button'>
            <Link
              to='/grocery-overview'
              className="generate-weekplan-button"
            >
              Make weekplan
            </Link>
          </div>
          </>
        )}
      </div>

      <RecipesSection
        selectable={true}
      />
    </div>
  )
}

export default GenerateRecipesPage