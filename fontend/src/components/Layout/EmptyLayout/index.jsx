import React from 'react';

const EmptyLayout = ({ children }) => {
  return (
    <div className="empty-layout">
      <div className="content">{children}</div>
    </div>
  );
};

export default EmptyLayout; 