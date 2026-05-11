import React, { useState } from 'react';
import { NavDropdown } from 'react-bootstrap'; 
import { useNavigate } from 'react-router-dom';
import './CustomDropDown.css'; 
function normalizeString(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

const CustomDropdown = ({ title, columns, onItemClick }) => {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const handleItemClick = (item, columnTitle) => {
    console.log('Clicked:', item, columnTitle);
    

    if (onItemClick) {

      const searchValue = typeof item === 'object' ? item.searchKey : item;
      onItemClick(searchValue);
      setShow(false);
      return;
    }

    const itemName = typeof item === 'object' ? item.name : item;
    const itemSearchKey = typeof item === 'object' ? item.searchKey : item;
    
    const normalizedColumnTitle = normalizeString(columnTitle);
    const normalizedItem = normalizeString(itemName);
    const path = `/product/${normalizedColumnTitle}/${normalizedItem}`;
    navigate(path, { state: { category: itemSearchKey } });
  };

  const safeColumns = Array.isArray(columns) ? columns : [];

  return (
    <NavDropdown
      title={<span className="dropdown-title">{title}</span>}
      id={typeof title === 'string' 
        ? `${title.toLowerCase().replace(' ', '-')}-dropdown`
        : 'custom-dropdown-menu'}
      show={show}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      className="custom-dropdown"
    >
      <div className="custom-dropdown-content">
        <div className="dropdown-grid">
          {safeColumns.map((column, index) => (
            <div key={index} className="dropdown-column">
              <p className="column-title">{column.title}</p>
              <ul className="list-unstyled dropdown-items">
                {column.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="dropdown-item-wrapper">
                    <NavDropdown.Item 
                      as="span"
                      onClick={() => handleItemClick(item, column.title)}
                      className="dropdown-item-link"
                    >
                      {typeof item === 'object' ? item.name : item}
                    </NavDropdown.Item>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </NavDropdown>
  );
};  

export default CustomDropdown;  