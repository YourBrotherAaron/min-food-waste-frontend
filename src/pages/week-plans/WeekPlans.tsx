import { useMealPlans } from '../../hooks/useMealPlan'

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
        <div>
            {userMealPlans?.map((mealPlan) => (
                <div key={mealPlan.id}>
                    <h2>{mealPlan.name}</h2>
                    <p>created at: {mealPlan.createdAt.toString()}</p>
                    {mealPlan.meals.map((meal) => (
                        <div key={meal.id}>
                            <p>{meal.recipeName}</p>
                            <img src={meal.imageUrl}/>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    )
}

export default WeekPlans