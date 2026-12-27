import { useState } from 'react'

import { useUpdateUnits } from '../../@hooks/useAccount'
import type { Units } from '../../@types/units'
import { useUnits } from '../../stores/authStore'

import './UnitsSetting.scss'

const OPTIONS: { value: Units; label: string; example: string }[] = [
    { value: 'METRIC', label: 'Metric', example: 'grams, millilitres' },
    { value: 'US', label: 'US', example: 'ounces, pounds, cups' },
]

function UnitsSetting() {
    const units = useUnits()
    const { mutate: updateUnits, isPending, isSuccess, isError } = useUpdateUnits()
    // Selected at once, so the choice doesn't jump back while it is being saved
    const [chosen, setChosen] = useState<Units | null>(null)

    function choose(value: Units) {
        setChosen(value)
        updateUnits(value, { onSettled: () => setChosen(null) })
    }

    return (
        <fieldset className='units-setting'>
            <legend>For amounts in recipes and your grocery list</legend>
            <div className='units-setting__options'>
                {OPTIONS.map(({ value, label, example }) => (
                    <label key={value} className='units-setting__option'>
                        <input
                            type='radio'
                            name='units'
                            checked={(chosen ?? units) === value}
                            disabled={isPending}
                            onChange={() => choose(value)}
                        />
                        <span>
                            <strong>{label}</strong>
                            <small>{example}</small>
                        </span>
                    </label>
                ))}
            </div>
            {isSuccess && <p className='profile-feedback profile-feedback--success' role='status'>Saved!</p>}
            {isError && (
                <p className='profile-feedback profile-feedback--error' role='alert'>
                    Something went wrong. Please try again.
                </p>
            )}
        </fieldset>
    )
}

export default UnitsSetting
