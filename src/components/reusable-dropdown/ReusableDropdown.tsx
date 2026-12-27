import { type ReactNode, useEffect, useRef, useState } from 'react'

import './ReusableDropdown.css'

type Props = {
    trigger: ReactNode;
    children: ReactNode;
    label: string;
}

function ReusableDropdown(props: Props) {
    const {
        trigger,
        children,
        label
    } = props;

    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    function toggleDropdown(){
        setIsOpen(!isOpen);
    }

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)){
                setIsOpen(false);
            }
        }
        if (isOpen){
            document.addEventListener('mousedown', handleClickOutside);
        }else {
            document.removeEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [isOpen]);

  return (
    <div className='reusable-dropdown' ref={dropdownRef}>
        <button
            type='button'
            className='reusable-dropdown-trigger'
            onClick={toggleDropdown}
            aria-label={label}
            aria-expanded={isOpen}
        >
            {trigger}
        </button>
        {isOpen && (
            <div className='dropdown-content'>
                {children}
            </div>
        )}
    </div>
  )
}

export default ReusableDropdown