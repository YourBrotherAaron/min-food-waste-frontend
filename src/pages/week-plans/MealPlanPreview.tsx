import type { MealPlanResponse } from "../../@types/meals";
import { AiOutlineEdit } from "react-icons/ai";
import { MdOutlineCalendarMonth } from "react-icons/md";
import { FaConciergeBell } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { GoClock } from "react-icons/go";
import { Link } from "react-router-dom";

type Props = {
  mealPlan: MealPlanResponse;
};

function MealPlanPreview({ mealPlan }: Props) {
  const createdDate = new Date(mealPlan.createdAt);

  const formattedDate = createdDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const previewMeals = mealPlan.meals.slice(0, 3);
  const displayImages = previewMeals.map((meal) => meal.imageUrl);

  const recipeIds = mealPlan.meals.map((meal) => meal.recipeId);
  const mealPlanUrl = `/meal-plan?ids=${recipeIds.join(",")}`;

  return (
    <div className="MealPlanPreview__wrapper">
      <div className="PreviewWrapper__information">
        <span className="preview__sub-title">
          <MdOutlineCalendarMonth/>
          <p>{formattedDate}</p>
        </span>

        <div className="preview-title__wrapper">
          <p className="preview__title">{mealPlan.name}</p>
          <span className="edit-icon"><AiOutlineEdit /></span>
        </div>
        <div>
          <p className="preview__sub-title">maybe add something here</p>
        </div>
        <div className="meal-info">
          <FaConciergeBell/>
          <p>{mealPlan.meals.length} meals</p>
          <GoClock/>
          <p>Last opened ---Implement later</p>
        </div>

          <Link
            className="view-details__button"
            to={mealPlanUrl}
          >
            View details
            <IoIosArrowForward/>
          </Link>
      </div>

      <div className={`meal-plan-images meal-plan-images--${displayImages.length}`}>
        {displayImages.map((imageUrl, index) => (
          <img
            key={`${imageUrl}-${index}`}
            src={imageUrl}
            alt={`Meal preview ${index + 1}`}
            className="meal-plan-image"
          />
        ))}
      </div>
    </div>
  );
}

export default MealPlanPreview;