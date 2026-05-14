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

function DropdownList({ title, secondTitle, items }: DropdownListProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [checkedLabels, setCheckedLabels] = useState<Set<string>>(new Set());

  const toggleItem = (label: string) => {
    setCheckedLabels(prev => {
      const next = new Set(prev);
      next.has(label) ? next.delete(label) : next.add(label);
      return next;
    });
  };

  const uncheckedItems = items.filter(item => !checkedLabels.has(item.label));
  const checkedItems = items.filter(item => checkedLabels.has(item.label));

  const renderRow = (item: DropdownItem, isChecked: boolean) => (
    <div className="dropdown-list__row" key={item.label}>
      <div className="dropdown-list__item-info">
        <input
          className="dropdown-list__checkbox"
          type="checkbox"
          checked={isChecked}
          onChange={() => toggleItem(item.label)}
        />
        <p
          className="dropdown-list__item-label"
          style={isChecked ? { textDecoration: 'line-through', opacity: 0.5 } : undefined}
        >
          {item.label}
        </p>
      </div>
      <p
        className="dropdown-list__item-value"
        style={isChecked ? { textDecoration: 'line-through', opacity: 0.5 } : undefined}
      >
        {item.value}
      </p>
    </div>
  );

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
            {isOpen ? '▲' : '▼'}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="dropdown-list__body">
          {uncheckedItems.map(item => renderRow(item, false))}
          {checkedItems.map(item => renderRow(item, true))}
        </div>
      )}
    </div>
  );
}

export default DropdownList;