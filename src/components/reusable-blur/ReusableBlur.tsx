import { type ReactNode, useEffect, useState } from "react";

import './ReusableBlur.css'

type Props = {
    trigger: ReactNode;
    children: ReactNode;
}

function ReusableBlur(props: Props) {
    const {
        trigger,
        children
    } = props;

    const [isOpen, setIsOpen] = useState(false);

    function openBlur(){
        setIsOpen(true);
    }

    function closeBlur(){
        setIsOpen(false)
    }

    function handleOverlayClick(event: React.MouseEvent<HTMLDivElement>) {
        if (event.target === event.currentTarget) {
            closeBlur();
        }
    }

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent){
            if (event.key === 'Escape'){
                closeBlur();
            }
        }

        if (isOpen){
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden'
        }else {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        }
    }, [isOpen]);

  return (
    <>
    {/* The Trigger Element */}
    <div className="reusable-blur-trigger" onClick={openBlur}>
        {trigger}
    </div>

    {/* The Overlay and Content (only rendered when isOpen is true) */}
    {isOpen && (
        <div
            className="reusable-blur-overlay"
            onClick={handleOverlayClick}
            role="dialog"
            aria-modal="true"
        >
            <div className="reusable-blur-content">
                {children}
            </div>
        </div>
    )}
</>
  )
}

export default ReusableBlur