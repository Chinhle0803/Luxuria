import React, { useState, useEffect } from 'react';
import { Dropdown, DropdownButton, Button, Badge } from 'react-bootstrap';
import '../../styles/styles.css'; 

const FilterBar = ({ onFilterChange }) => {
  const [sortOptions] = useState([
    'Giá: Thấp đến Cao',
    'Giá: Cao đến Thấp',
  ]);

  const [priceOptions] = useState([
    '300000-1000000',
    '1000000 - 5000000',
    '5000000 - 10000000',
    '1000000+',
  ]);

  const [collectionsOptions] = useState([
    'Nhẫn cưới',
    'Nhẫn kỷ niệm',
    'Quà tặng',
  ]);

  const [gemstonesOptions] = useState([
    'Kim cương',
    'Ruby',
    'Sapphire',
  ]);

  const [metalOptions] = useState([
    'Vàng',
    'Bạc',
    'Platinum',
    'Vàng trắng',
  ]);

  // Add size options based on category
  const [sizeOptions] = useState([
    '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'
  ]);

  const [activeSort, setActiveSort] = useState('');
  const [activePrice, setActivePrice] = useState('');
  const [activeCollection, setActiveCollection] = useState('');
  const [activeGemstone, setActiveGemstone] = useState('');
  const [activeMetal, setActiveMetal] = useState('');
  const [activeSize, setActiveSize] = useState('');


  const handleSortSelect = (eventKey) => {
    setActiveSort(eventKey);
    applyFilters({ sort: eventKey });
  };

  const handlePriceSelect = (eventKey) => {
    setActivePrice(eventKey);
    applyFilters({ price: eventKey });
  };

  const handleCollectionSelect = (eventKey) => {
    setActiveCollection(eventKey);
    applyFilters({ collection: eventKey });
  };

  const handleGemstoneSelect = (eventKey) => {
    setActiveGemstone(eventKey);
    applyFilters({ gemstone: eventKey });
  };

  const handleMetalSelect = (eventKey) => {
    setActiveMetal(eventKey);
    applyFilters({ metal: eventKey });
  };

  const handleSizeSelect = (eventKey) => {
    setActiveSize(eventKey);
    applyFilters({ size: eventKey });
  };

  // Reset all filters
  const resetFilters = () => {
    setActiveSort('');
    setActivePrice('');
    setActiveCollection('');
    setActiveGemstone('');
    setActiveMetal('');
    setActiveSize('');
    
    if (onFilterChange) {
      onFilterChange({
        sort: '',
        price: '',
        collection: '',
        gemstone: '',
        metal: '',
        size: ''
      });
    }
  };
  const getActiveFilterCount = () => {
    let count = 0;
    if (activeSort) count++;
    if (activePrice) count++;
    if (activeCollection) count++;
    if (activeGemstone) count++;
    if (activeMetal) count++;
    if (activeSize) count++;
    return count;
  };
  const getActiveStyle = (isActive) => {
    return isActive ? {
      color: '#8B7D6B',
      fontWeight: 'bold',
      borderBottom: '2px solid #8B7D6B'
    } : {
      color: '#8B7D6B',
      border: 'none',
      background: 'none'
    };
  };

  const applyFilters = (newFilter) => {
    const filters = {
      sort: activeSort,
      price: activePrice,
      collection: activeCollection,
      gemstone: activeGemstone,
      metal: activeMetal,
      size: activeSize,
      ...newFilter
    };
    
    if (onFilterChange) {
      onFilterChange(filters);
    }
  };

  return (
    <div className="filter-bar" style={{ backgroundColor: '#fff', borderBottom: '1px solid #ddd', padding: '10px 20px' }}>
      <div className="d-flex align-items-center justify-content-between w-100">
        <DropdownButton
          id="sort-dropdown"
          title={
            <>
              {activeSort ? (
                <span style={{ fontWeight: 'bold' }}>{activeSort}</span>
              ) : (
                "Sắp xếp"
              )}
            </>
          }
          variant="light"
          className="filter-dropdown"
          style={getActiveStyle(activeSort)}
          onSelect={handleSortSelect}
        >
          {sortOptions.map((option, index) => (
            <Dropdown.Item 
              key={index} 
              eventKey={option} 
              active={activeSort === option}
            >
              {option}
            </Dropdown.Item>
          ))}
        </DropdownButton>

        <DropdownButton
          id="price-dropdown"
          title={
            <>
              {activePrice ? (
                <span style={{ fontWeight: 'bold' }}>Giá: {activePrice}</span>
              ) : (
                "Giá"
              )}
            </>
          }
          variant="light"
          className="filter-dropdown"
          style={getActiveStyle(activePrice)}
          onSelect={handlePriceSelect}
        >
          {priceOptions.map((option, index) => (
            <Dropdown.Item 
              key={index} 
              eventKey={option}
              active={activePrice === option}
            >
              {option}
            </Dropdown.Item>
          ))}
        </DropdownButton>

        <DropdownButton
          id="collections-dropdown"
          title={
            <>
              {activeCollection ? (
                <span style={{ fontWeight: 'bold' }}>{activeCollection}</span>
              ) : (
                "Bộ sưu tập"
              )}
            </>
          }
          variant="light"
          className="filter-dropdown"
          style={getActiveStyle(activeCollection)}
          onSelect={handleCollectionSelect}
        >
          {collectionsOptions.map((option, index) => (
            <Dropdown.Item 
              key={index} 
              eventKey={option}
              active={activeCollection === option}
            >
              {option}
            </Dropdown.Item>
          ))}
        </DropdownButton>

        <DropdownButton
          id="gemstones-dropdown"
          title={
            <>
              {activeGemstone ? (
                <span style={{ fontWeight: 'bold' }}>{activeGemstone}</span>
              ) : (
                "Loại đá"
              )}
            </>
          }
          variant="light"
          className="filter-dropdown"
          style={getActiveStyle(activeGemstone)}
          onSelect={handleGemstoneSelect}
        >
          {gemstonesOptions.map((option, index) => (
            <Dropdown.Item 
              key={index} 
              eventKey={option}
              active={activeGemstone === option}
            >
              {option}
            </Dropdown.Item>
          ))}
        </DropdownButton>

        <DropdownButton
          id="metal-dropdown"
          title={
            <>
              {activeMetal ? (
                <span style={{ fontWeight: 'bold' }}>{activeMetal}</span>
              ) : (
                "Chất liệu"
              )}
            </>
          }
          variant="light"
          className="filter-dropdown"
          style={getActiveStyle(activeMetal)}
          onSelect={handleMetalSelect}
        >
          {metalOptions.map((option, index) => (
            <Dropdown.Item 
              key={index} 
              eventKey={option}
              active={activeMetal === option}
            >
              {option}
            </Dropdown.Item>
          ))}
        </DropdownButton>

        <DropdownButton
          id="size-dropdown"
          title={
            <>
              {activeSize ? (
                <span style={{ fontWeight: 'bold' }}>Size: {activeSize}</span>
              ) : (
                "Kích thước"
              )}
            </>
          }
          variant="light"
          className="filter-dropdown"
          style={getActiveStyle(activeSize)}
          onSelect={handleSizeSelect}
        >
          {sizeOptions.map((option, index) => (
            <Dropdown.Item 
              key={index} 
              eventKey={option}
              active={activeSize === option}
            >
              {option}
            </Dropdown.Item>
          ))}
        </DropdownButton>
        
        {getActiveFilterCount() > 0 && (
          <Button 
            variant="outline-secondary" 
            size="sm"
            onClick={resetFilters}
            style={{ 
              color: '#8B7D6B', 
              borderColor: '#d1c9bd',
              marginLeft: '10px'
            }}
          >
            Xóa bộ lọc
            <Badge 
              bg="secondary" 
              pill 
              style={{ marginLeft: '5px', backgroundColor: '#8B7D6B' }}
            >
              {getActiveFilterCount()}
            </Badge>
          </Button>
        )}
      </div>
    </div>
  );
};

export default FilterBar;