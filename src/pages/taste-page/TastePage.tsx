import { Link, useNavigate } from 'react-router-dom'

import { useTaste } from '../../@hooks/useTaste'
import TasteForm from '../../components/taste-form/TasteForm'

import './TastePage.scss'

function TastePage() {
    const navigate = useNavigate()
    const { data: taste, isError } = useTaste()

    return (
        <div className='taste-page'>
            <h1 className='page-title'>What do you like?</h1>
            <p className='taste-page__intro'>
                We use this to pick recipes for you. You can change it later in your settings.
            </p>

            <div className='taste-page__card'>
                {taste && (
                    <TasteForm
                        initialTaste={taste}
                        onSaved={() => void navigate('/make-weekplan')}
                        secondaryAction={<Link className='taste-page__skip' to='/make-weekplan'>Skip for now</Link>}
                    />
                )}
                {!taste && !isError && <p>Loading...</p>}
                {isError && (
                    <p role='alert'>
                        We couldn't load this page. <Link to='/make-weekplan'>Go to the recipes</Link>
                    </p>
                )}
            </div>
        </div>
    )
}

export default TastePage
