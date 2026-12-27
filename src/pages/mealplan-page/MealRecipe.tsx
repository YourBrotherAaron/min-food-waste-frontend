import { useState } from "react";
import { LuCookingPot } from "react-icons/lu";
import { MdOpenInNew, MdOutlinePeopleAlt, MdSchedule } from "react-icons/md";

import type { DetailedMealResponse } from "../../@types/meals";
import { useUnits } from "../../stores/authStore";
import RecipeImage from "../../components/recipe-image/RecipeImage";
import { formatMinutes } from "../../utils/formatMinutes";
import { formatAmount, readAmount } from "../../utils/grocery/amounts";
import CookingMode from "./CookingMode";

type Props = {
  meal: DetailedMealResponse
  checked: string[]
  onToggle: (key: string) => void
}

function MealRecipe({ meal, checked, onToggle }: Props) {
  const units = useUnits()
  const [isCooking, setIsCooking] = useState(false)

  const steps = meal.instructions.map(({ step }) => step)

  return (
    <article className="meal-recipe">
      <div className="meal-recipe__header">
        <RecipeImage src={meal.imageUrl} alt="" className="meal-recipe__photo" />
        <div className="meal-recipe__intro">
          <h2 className="meal-recipe__title heading">{meal.title}</h2>
          <div className="meal-recipe__meta">
            <span><MdSchedule aria-hidden /> {formatMinutes(meal.readyInMinutes)}</span>
            <span><MdOutlinePeopleAlt aria-hidden /> {meal.servings} {meal.servings === 1 ? "serving" : "servings"}</span>
          </div>
          {steps.length > 0 && (
            <button type="button" className="button button--small button--outline" onClick={() => setIsCooking(true)}>
              <LuCookingPot aria-hidden />
              Start cooking
            </button>
          )}
        </div>
      </div>

      <div className="meal-recipe__body">
        <section className="meal-ingredients">
          <h3 className="meal-recipe__subtitle heading">Ingredients</h3>
          <ul>
            {meal.ingredients.map((ingredient, index) => {
              const amount = readAmount(ingredient, units)
              const key = `${meal.id}-${index}`
              return (
                <li key={key}>
                  <label>
                    <input type="checkbox" checked={checked.includes(key)} onChange={() => onToggle(key)} />
                    <span className="meal-ingredients__name">{ingredient.name}</span>
                    {amount && <span className="meal-ingredients__amount">{formatAmount(amount, units)}</span>}
                  </label>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="meal-steps">
          <h3 className="meal-recipe__subtitle heading">Steps</h3>
          {steps.length > 0 ? (
            <ol>
              {/* Numbered here, because a recipe with several parts starts at 1 again for each part */}
              {steps.map((step, index) => (
                <li key={index}>
                  <span className="meal-steps__number" aria-hidden>{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          ) : (
            <div className="meal-steps__none">
              <p>We don't have the steps of this recipe. You may find them on the website it comes from.</p>
              <a
                className="button button--small button--outline"
                href={`https://spoonacular.com/recipes/${slug(meal.title)}-${meal.externalId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MdOpenInNew aria-hidden />
                Open the recipe
              </a>
            </div>
          )}
        </section>
      </div>

      {isCooking && <CookingMode title={meal.title} steps={steps} onClose={() => setIsCooking(false)} />}
    </article>
  )
}

const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

export default MealRecipe
