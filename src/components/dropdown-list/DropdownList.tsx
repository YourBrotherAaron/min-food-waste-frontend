
import { useState } from 'react';
import './DropdownList.css'

type DropdownItem = {
	label: string;
	value: string;
}

type DropdownListProps = {
	title: string;
	secondTitle: string;
	items: DropdownItem[];
}

function DropdownList( {
	title,
	secondTitle,
	items
}: DropdownListProps ) {

	const [isOpen, setIsOpen] = useState(true);

  return (
    <div className='dropdown-list'>
			<div className='dropdown-list-header'>
				<p>{title}</p>
				<div className="dropdown-list-header-right">
          {secondTitle && <p>{secondTitle}</p>}
          <button type="button" onClick={() => setIsOpen(!isOpen)}>{isOpen ? "▲" : "▼"}</button>
        </div>
			</div>

			{isOpen && (
				<div className='dropdown-list-body'>
					{items.map((item, index) => (
						<div className='dropdown-list-row' key={index}>
							<div className='testing'>
								<input type='checkbox'/>
								<p>{item.label}</p>
							</div>
							<p>{item.value}</p>
						</div>
					))}
				</div>
			)}
    </div>
  )
}

export default DropdownList