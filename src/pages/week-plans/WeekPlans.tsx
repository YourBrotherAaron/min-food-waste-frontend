import { FiPlus } from "react-icons/fi";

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

    return (
        <div className='weekplan-page__wrapper'>
            <Link to="/make-weekplan" className='button btn-fixed-action create-new-weekplan__button'>
                <FiPlus/>
                <p>Create new</p>
            </Link>
            <p className='page-title'>My week plans</p>
            {sortedMealPlans?.map((mealPlan) => (
                <MealPlanPreview
                    key={mealPlan.id}
                    mealPlan={mealPlan}
                />
            ))}
        </div>
    )
}

export default WeekPlans