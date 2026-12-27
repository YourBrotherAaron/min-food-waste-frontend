import { useState } from 'react';
import './DropdownList.scss';

export type DropdownItem = {
  id: string;
  label: string;
  value: string;
  // Smaller, behind the value
  note?: string;
};

type DropdownListProps = {
  title: string;
  secondTitle: string;
  items: DropdownItem[];
};

function DropdownList({ title, secondTitle, items }: DropdownListProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    if (checkedIds.has(id)) {
      setCheckedIds(prev => { const n = new Set(prev); n.delete(id); return n; });
    } else {
      setPendingIds(prev => new Set(prev).add(id));
      setTimeout(() => {
        setPendingIds(prev => { const n = new Set(prev); n.delete(id); return n; });
        setCheckedIds(prev => new Set(prev).add(id));
      }, 600);
    }
  };

  const uncheckedItems = items.filter(item => !checkedIds.has(item.id));
  const checkedItems = items.filter(item => checkedIds.has(item.id));

  const renderRow = (item: DropdownItem, isChecked: boolean) => {
    const isPending = pendingIds.has(item.id);

    return (
      <div
        className={`dropdown-list__row ${isPending ? 'is-pending' : ''}`}
        key={item.id}
      >
        <div className="dropdown-list__item-info">
          <input
            className="dropdown-list__checkbox"
            type="checkbox"
            checked={isChecked || isPending}
            onChange={() => toggleItem(item.id)}
          />
          <p className={`dropdown-list__item-label ${isPending ? 'striking' : ''} ${isChecked ? 'struck' : ''}`}>
            {item.label}
          </p>
        </div>
        <p className={`dropdown-list__item-value ${isChecked ? 'struck' : ''}`}>
          {item.value}
          {item.note && <> <span className="dropdown-list__item-note">({item.note})</span></>}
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