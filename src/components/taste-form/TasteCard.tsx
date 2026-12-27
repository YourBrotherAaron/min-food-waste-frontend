import type { ReactNode } from 'react'
import { MdCheck } from 'react-icons/md'

type Props = {
    type: 'checkbox' | 'radio'
    name?: string
    label: string
    picture: ReactNode
    flag?: string
    checked: boolean
    onChange: () => void
}

function TasteCard({ type, name, label, picture, flag, checked, onChange }: Props) {
    return (
        <label className='taste-card'>
            <input type={type} name={name} checked={checked} onChange={onChange} />
            <span className='taste-card__body'>
                <MdCheck className='taste-card__check' aria-hidden />
                {picture}
                <span className='taste-card__label'>
                    {flag && <img className='taste-card__flag' src={flag} alt='' />}
                    {label}
                </span>
            </span>
        </label>
    )
}

export default TasteCard
