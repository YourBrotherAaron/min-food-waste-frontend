import { type ReactNode, useEffect, useRef } from 'react'
import { MdClose } from 'react-icons/md'

import './Modal.scss'

type Props = {
    label: string
    className?: string
    onClose: () => void
    children: ReactNode
}

// The browser's own dialog keeps the keyboard inside the window and closes it with Escape
function Modal({ label, className = '', onClose, children }: Props) {
    const dialog = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const element = dialog.current
        element?.showModal()
        document.body.style.overflow = 'hidden'

        return () => {
            element?.close()
            document.body.style.overflow = ''
        }
    }, [])

    return (
        <dialog
            ref={dialog}
            className={`modal ${className}`}
            aria-label={label}
            onCancel={(e) => {
                e.preventDefault()
                onClose()
            }}
            // The content fills the window, so only a click next to it lands on the dialog itself
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className='modal__content'>
                <button type='button' className='modal__close' aria-label='Close' onClick={onClose}>
                    <MdClose aria-hidden />
                </button>
                {children}
            </div>
        </dialog>
    )
}

export default Modal
