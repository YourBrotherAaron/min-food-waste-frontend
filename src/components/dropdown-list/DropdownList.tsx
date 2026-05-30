import { useState } from 'react';
import './DropdownList.scss';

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
  const [pendingLabels, setPendingLabels] = useState<Set<string>>(new Set());

  const toggleItem = (label: string) => {
    if (checkedLabels.has(label)) {
      setCheckedLabels(prev => { const n = new Set(prev); n.delete(label); return n; });
    } else {
      setPendingLabels(prev => new Set(prev).add(label));
      setTimeout(() => {
        setPendingLabels(prev => { const n = new Set(prev); n.delete(label); return n; });
        setCheckedLabels(prev => new Set(prev).add(label));
      }, 600);
    }
  };

  const uncheckedItems = items.filter(item => !checkedLabels.has(item.label));
  const checkedItems = items.filter(item => checkedLabels.has(item.label));

  const renderRow = (item: DropdownItem, isChecked: boolean) => {
    const isPending = pendingLabels.has(item.label);

    return (
      <div
        className={`dropdown-list__row ${isPending ? 'is-pending' : ''}`}
        key={item.label}
      >
        <div className="dropdown-list__item-info">
          <input
            className="dropdown-list__checkbox"
            type="checkbox"
            checked={isChecked || isPending}
            onChange={() => toggleItem(item.label)}
          />
          <p className={`dropdown-list__item-label ${isPending ? 'striking' : ''} ${isChecked ? 'struck' : ''}`}>
            {item.label}
          </p>
        </div>
        <p className={`dropdown-list__item-value ${isChecked ? 'struck' : ''}`}>
          {item.value}
        </p>
      </div>
    );
  };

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