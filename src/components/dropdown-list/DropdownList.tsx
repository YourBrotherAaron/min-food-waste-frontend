import { useState } from 'react';
import './DropdownList.css';

type DropdownItem = {
  label: string;
  value: string;
};

type DropdownListProps = {
  title: string;
  secondTitle: string;
  items: DropdownItem[];
};

function DropdownList({
  title,
  secondTitle,
  items
}: DropdownListProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="dropdown-list">
      <div className="dropdown-list__header">
        <p className="dropdown-list__title">{title}</p>

        <div className="dropdown-list__header-actions">
          {secondTitle && (
            <p className="dropdown-list__subtitle">{secondTitle}</p>
          )}

          <button
            className="dropdown-list__toggle-button"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "▲" : "▼"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="dropdown-list__body">
          {items.map((item, index) => (
            <div className="dropdown-list__row" key={index}>
              <div className="dropdown-list__item-info">
                <input
                  className="dropdown-list__checkbox"
                  type="checkbox"
                />

                <p className="dropdown-list__item-label">
                  {item.label}
                </p>
              </div>

              <p className="dropdown-list__item-value">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DropdownList;