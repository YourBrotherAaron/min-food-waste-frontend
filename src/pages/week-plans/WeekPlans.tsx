import { FiPlus } from "react-icons/fi";
import { MdOutlineCalendarMonth } from "react-icons/md";

import { Link } from "react-router-dom";

import { useMealPlans } from '../../@hooks/useMealPlan'
import MealPlanPreview from './MealPlanPreview'

import './WeekPlan.scss'

function WeekPlans() {
    const {
        data: userMealPlans,
        isLoading,
        isError,
        error
    } = useMealPlans();

    const sortedMealPlans = [...(userMealPlans ?? [])].sort((a, b) => {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    if (isLoading) {
        return <div className='weekplan-page__wrapper'>Loading meal plans...</div>
    }

    if (isError) {
        return <div className='weekplan-page__wrapper'>Error: {error.message}</div>
    }

    if (sortedMealPlans.length === 0) {
        return  <div className="weekplans-empty weekplan-page__wrapper">
                    <MdOutlineCalendarMonth className="weekplans-empty__icon" />
                    <p className="weekplans-empty__title">No meal plans yet</p>
                    <p className="weekplans-empty__subtitle">Create your first meal plan and start planning your week</p>
                    <Link className="button" to="/make-weekplan">Create a meal plan</Link>
                </div>
    }

    return (
        <div className='weekplan-page__wrapper'>
            <Link to="/make-weekplan" className='button btn-fixed-action create-new-weekplan__button'>
                <FiPlus/>
                <p>Create new</p>
            </Link>
            <p className='page-title'>My week plans</p>
                {sortedMealPlans.map((mealPlan) => (
                    <MealPlanPreview
                        key={mealPlan.id}
                        mealPlan={mealPlan}
                    />
                ))}
        </div>
    )
}

export default WeekPlans