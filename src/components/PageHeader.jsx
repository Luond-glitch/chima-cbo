import React from 'react';

export default function PageHeader({ title, subtitle }) {
  return (
    <header className="page-header">
      <div className="page-header-glow" aria-hidden="true" />
      <div className="container">
        <h1 className="page-header-title">{title}</h1>
        {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
      </div>
    </header>
  );
}