import { useState } from "react";
import { FaList } from "react-icons/fa6";
import { LuCookingPot } from "react-icons/lu";
import { MdOutlineCalendarMonth, MdOutlineEdit } from "react-icons/md";
import { Link } from "react-router-dom";

import type { MealPlanResponse } from "../../@types/meals";
import { useUpdateUserMealPlan } from "../../@hooks/useMealPlan";
import RecipeImage from "../../components/recipe-image/RecipeImage";

type Props = {
  mealPlan: MealPlanResponse;
};

const MAX_IMAGES = 5;
const MAX_TITLES = 3;

function MealPlanPreview({ mealPlan }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(mealPlan.name);

  const { mutate: updateMealPlan } = useUpdateUserMealPlan();

  const { meals } = mealPlan;
  const images = meals.slice(0, MAX_IMAGES);
  const hiddenImages = meals.length - images.length;
  const hiddenTitles = meals.length - MAX_TITLES;

  const createdAt = new Date(mealPlan.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  function saveName() {
    setIsEditing(false);
    const newName = name.trim();
    setName(newName || mealPlan.name);
    if (newName && newName !== mealPlan.name) {
      updateMealPlan({ mealPlanId: mealPlan.id, name: newName });
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    // Leaving the field saves the name
    if (e.key === "Enter") e.currentTarget.blur();

    if (e.key === "Escape") {
      setIsEditing(false);
      setName(mealPlan.name);
    }
  }

  return (
    <article className="week-card">
      <div className="week-card__information">
        <div className="week-card__title-row">
          {isEditing ? (
            <input
              className="week-card__title week-card__title--editing heading"
              aria-label="Name of the plan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={saveName}
              autoFocus
            />
          ) : (
            <>
              <h2 className="week-card__title heading">{name}</h2>
              <button
                type="button"
                className="week-card__edit"
                aria-label={`Rename ${name}`}
                onClick={() => setIsEditing(true)}
              >
                <MdOutlineEdit aria-hidden />
              </button>
            </>
          )}
        </div>

        <div className="week-card__facts">
          <span><LuCookingPot aria-hidden /> {meals.length} {meals.length === 1 ? "meal" : "meals"}</span>
          <span><MdOutlineCalendarMonth aria-hidden /> Made on {createdAt}</span>
        </div>

        <p className="week-card__meals">
          {meals.slice(0, MAX_TITLES).map((meal) => meal.title).join(", ")}
          {hiddenTitles > 0 && ` and ${hiddenTitles} more`}
        </p>

        <div className="week-card__actions">
          <Link className="button button--small" to={`/meal-plan?id=${mealPlan.id}`}>
            Open plan
          </Link>
          <Link className="button button--small button--outline" to={`/grocery-overview?id=${mealPlan.id}`}>
            <FaList aria-hidden />
            Shopping list
          </Link>
        </div>
      </div>

      <div className={`week-card__images week-card__images--${images.length}`}>
        {images.map((meal, index) => (
          <div key={`${meal.id}-${index}`} className="week-card__image">
            <RecipeImage src={meal.imageUrl} alt={meal.title} />
            {hiddenImages > 0 && index === images.length - 1 && (
              <span className="week-card__more">+{hiddenImages}</span>
            )}
          </div>
        ))}
      </div>
    </article>
  );
}

export default MealPlanPreview;
