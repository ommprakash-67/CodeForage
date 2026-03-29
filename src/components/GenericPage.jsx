import React from 'react';

const GenericPage = ({ title }) => {
  return (
    <div className="container" style={{ padding: '120px 0', minHeight: '60vh' }}>
      <h1 className="text-gradient" style={{ fontSize: '48px', marginBottom: '24px' }}>{title}</h1>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '18px', maxWidth: '800px', lineHeight: '1.8' }}>
        This is a placeholder page for {title}. Content will be added here in the future.
      </p>
    </div>
  );
};

export default GenericPage;
