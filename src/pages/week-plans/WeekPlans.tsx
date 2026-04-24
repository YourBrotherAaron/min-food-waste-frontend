import { FiPlus } from "react-icons/fi";

import { useMealPlans } from '../../hooks/useMealPlan'
import MealPlanPreview from './MealPlanPreview'

import './WeekPlan.css'

function WeekPlans() {
    const {
        data: userMealPlans,
        isLoading,
        isError,
        error
    } = useMealPlans();

    if (isLoading) {
        return <div>Loading meal plans...</div>
    }

    if (isError) {
        return <div>Errpr: {error.message}</div>
    }

    return (
        <div className='Weekplan-page__wrapper'>
            <button className='create-new-weekplan__button'>
                <FiPlus/>
                <p>Create new</p>
            </button>
            <p className='page-title'>My week plans</p>
            {userMealPlans?.map((mealPlan) => (

                <MealPlanPreview 
                    key={mealPlan.id} 
                    mealPlan={mealPlan}
                />
            ))}
        </div>
    )
}

export default WeekPlans