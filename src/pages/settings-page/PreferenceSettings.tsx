import { useTaste } from '../../@hooks/useTaste'
import TasteForm from '../../components/taste-form/TasteForm'
import UnitsSetting from './UnitsSetting'

function PreferenceSettings() {
    const { data: taste, isError } = useTaste()

    return (
        <>
            <div className='profile-card'>
                <div className='profile-card__header'>
                    <p>What You Like</p>
                </div>

                <div className='profile-card__body profile-card__body--taste'>
                    {taste && <TasteForm initialTaste={taste} />}
                    {!taste && <p>{isError ? "We couldn't load this. Please try again later." : 'Loading...'}</p>}
                </div>
            </div>

            <div className='profile-card'>
                <div className='profile-card__header'>
                    <p>Units</p>
                </div>

                <div className='profile-card__body profile-card__body--units'>
                    <UnitsSetting />
                </div>
            </div>
        </>
    )
}

export default PreferenceSettings
