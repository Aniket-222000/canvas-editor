import React from 'react';
import './Toolbar.css';

const Toolbar = ({
  onToolSelect,
  activeToolType,
  onColorChange,
  onDelete,
  onUndo,
  onRedo,
  onExport,
  onToggleLock,
  selectedObject,
}) => {
  // Available colors for the color picker
  const colors = [
    '#f44336', // Red
    '#e91e63', // Pink
    '#9c27b0', // Purple
    '#673ab7', // Deep Purple
    '#3f51b5', // Indigo
    '#2196f3', // Blue
    '#03a9f4', // Light Blue
    '#00bcd4', // Cyan
    '#009688', // Teal
    '#4caf50', // Green
    '#8bc34a', // Light Green
    '#cddc39', // Lime
    '#ffeb3b', // Yellow
    '#ffc107', // Amber
    '#ff9800', // Orange
    '#ff5722', // Deep Orange
    '#795548', // Brown
    '#607d8b', // Blue Grey
    '#9e9e9e', // Grey
    '#000000', // Black
    '#ffffff', // White
  ];

  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <button
          className={`tool-button ${activeToolType === 'rectangle' ? 'active' : ''}`}
          onClick={() => onToolSelect('rectangle')}
          title="Add Rectangle"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <rect x="2" y="2" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        
        <button
          className={`tool-button ${activeToolType === 'circle' ? 'active' : ''}`}
          onClick={() => onToolSelect('circle')}
          title="Add Circle"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        
        <button
          className={`tool-button ${activeToolType === 'text' ? 'active' : ''}`}
          onClick={() => onToolSelect('text')}
          title="Add Text"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <text x="2" y="17" fontSize="16" fontWeight="bold" fill="currentColor">T</text>
          </svg>
        </button>
        
        <button
          className={`tool-button ${activeToolType === 'pen' ? 'active' : ''}`}
          onClick={() => onToolSelect('pen')}
          title="Draw with Pen"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </div>
      
      <div className="toolbar-section">
        <button
          className="tool-button"
          onClick={onDelete}
          disabled={!selectedObject}
          title="Delete Selected"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor" />
          </svg>
        </button>
        
        <button
          className="tool-button"
          onClick={onUndo}
          title="Undo"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z" fill="currentColor" />
          </svg>
        </button>
        
        <button
          className="tool-button"
          onClick={onRedo}
          title="Redo"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 16c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 16h9V7l-3.6 3.6z" fill="currentColor" />
          </svg>
        </button>
        
        <button
          className="tool-button"
          onClick={() => onToggleLock()}
          disabled={!selectedObject}
          title="Lock/Unlock Object"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" fill="currentColor" />
          </svg>
        </button>
      </div>
      
      <div className="toolbar-section">
        <div className="color-picker">
          {colors.map((color) => (
            <button
              key={color}
              className="color-button"
              style={{ backgroundColor: color }}
              onClick={() => onColorChange(color)}
              disabled={!selectedObject}
              title={color}
            />
          ))}
        </div>
      </div>
      
      <div className="toolbar-section">
        <div className="export-dropdown">
          <button className="tool-button" title="Export">
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M19 12v7H5v-7H3v7c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-6 .67l2.59-2.58L17 11.5l-5 5-5-5 1.41-1.41L11 12.67V3h2v9.67z" fill="currentColor" />
            </svg>
          </button>
          <div className="export-dropdown-content">
            <button onClick={() => onExport('png')}>Export as PNG</button>
            <button onClick={() => onExport('svg')}>Export as SVG</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;