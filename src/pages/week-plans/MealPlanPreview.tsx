import type { MealPlanResponse } from "../../@types/meals";
import { AiOutlineEdit } from "react-icons/ai";
import { MdOutlineCalendarMonth } from "react-icons/md";
import { FaConciergeBell } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { GoClock } from "react-icons/go";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useUpdateUserMealPlan } from "../../@hooks/useMealPlan";

type Props = {
  mealPlan: MealPlanResponse;
};

function MealPlanPreview({ mealPlan }: Props) {
	const [isEditing, setIsEditing] = useState(false);
	const [name, setName] = useState(mealPlan.name);

	const { mutate: updateMealPlan } = useUpdateUserMealPlan();

  const createdDate = new Date(mealPlan.createdAt);
  const lastOpenedDate = new Date(mealPlan.lastOpened);

	const handleSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter") {
			setIsEditing(false)
			updateMealPlan({ mealPlanId: mealPlan.id, name: name });
		}

		if (e.key === "Escape") {
			setIsEditing(false)
			setName(mealPlan.name)
		}

	}

  const formattedCreatedAtDate = createdDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const formattedLastOpenedDate = lastOpenedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const previewMeals = mealPlan.meals.slice(0, 3);
  const displayImages = previewMeals.map((meal) => meal.imageUrl);
	const truncate = (title: string) => {
		const words = title.split(" ");
		if (words.length <= 2) return title;
		return words.slice(0, 2).join(" ") + "... ";
	}

  return (
    <div className="meal-plan-preview__wrapper">
      <div className="preview-wrapper__information">
        <span className="preview__sub-title">
          <MdOutlineCalendarMonth/>
          <p>{formattedCreatedAtDate}</p>
        </span>

				<div className="preview-title__wrapper">
					{isEditing ? (
						<input
							className="preview__title preview__title--editing"
							value={name}
							onChange={(e) => setName(e.target.value)}
							onKeyDown={handleSubmit}
							onBlur={() => setIsEditing(false)} // also close if user clicks away
							autoFocus
						/>
					) : (
						<p className="preview__title">{name}</p>
					)}
					<span className="edit-icon" onClick={() => setIsEditing(true)}>
						<AiOutlineEdit />
					</span>
				</div>

        <div>
          <p className="preview__sub-title">{previewMeals.map((meals) => truncate(meals.title))}</p>
        </div>
        <div className="meal-info">
          <span>
            <FaConciergeBell/>
            <p>{mealPlan.meals.length} meals</p>
          </span>
          <span>
            <GoClock/>
            <p>Last opened, {formattedLastOpenedDate}</p>
          </span>
        </div>

        <Link
          className="button view-details__button"
          to={`/meal-plan?id=${mealPlan.id}`}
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