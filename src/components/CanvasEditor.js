import React, { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import useCanvas from '../hooks/useCanvas';
import Toolbar from './Toolbar';
import ShareModal from './ShareModal';
import Notification from './Notification';
import './CanvasEditor.css';

const CanvasEditor = () => {
  const { sceneId } = useParams();
  const location = useLocation();
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [activeToolType, setActiveToolType] = useState(null);
  const [notification, setNotification] = useState(null);
  
  // Check if we're in view-only mode
  const queryParams = new URLSearchParams(location.search);
  const viewOnly = queryParams.get('viewOnly') === 'true';
  
  // Initialize canvas with our custom hook
  const {
    canvasRef,
    isLoading,
    selectedObject,
    addShape,
    addText,
    enableDrawingMode,
    disableDrawingMode,
    deleteSelected,
    changeObjectColor,
    undo,
    redo,
    exportCanvas,
    toggleObjectLock,
    storageMode
  } = useCanvas(sceneId, viewOnly);
  
  // Show notification when using localStorage instead of Firebase
  useEffect(() => {
    if (storageMode === 'local') {
      setNotification({
        message: 'Using local storage mode. Your changes will not be saved to the cloud.',
        type: 'warning'
      });
    }
  }, [storageMode]);
  
  // Handle tool selection
  const handleToolSelect = (toolType) => {
    // Disable drawing mode first
    disableDrawingMode();
    
    // Set the active tool
    console.log('Tool selected:', toolType); // Add this line
    setActiveToolType(toolType);
    
    // Handle specific tool actions
    switch (toolType) {
      case 'rectangle':
        addShape('rectangle');
        break;
      case 'circle':
        addShape('circle');
        break;
      case 'text':
        addText();
        break;
      case 'pen':
        enableDrawingMode();
        break;
      default:
        break;
    }
  };
  
  // Handle color change
  const handleColorChange = (color) => {
    changeObjectColor(color);
  };

  
  
  // Handle export
  const handleExport = (format) => {
    const dataUrl = exportCanvas(format);
    if (dataUrl) {
      const link = document.createElement('a');
      link.download = `canvas-${sceneId}.${format}`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };
  
  // Toggle share modal
  const toggleShareModal = () => {
    setIsShareModalOpen(!isShareModalOpen);
  };
  
  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        deleteSelected();
      } else if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z') {
          undo();
        } else if (e.key === 'y' || (e.shiftKey && e.key === 'z')) {
          redo();
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [deleteSelected, undo, redo]);
  
  return (
    <div className="canvas-editor">
      {notification && (
        <Notification 
          message={notification.message} 
          type={notification.type} 
          onClose={() => setNotification(null)} 
        />
      )}
      <div className="header">
        <h1>Canvas Editor</h1>
        <div className="header-actions">
          {!viewOnly && (
            <button className="share-button" onClick={toggleShareModal}>
              Share Canvas
            </button>
          )}
        </div>
      </div>
      
      {!viewOnly && (
        <Toolbar
          onToolSelect={handleToolSelect}
          activeToolType={activeToolType}
          onColorChange={handleColorChange}
          onDelete={deleteSelected}
          onUndo={undo}
          onRedo={redo}
          onExport={handleExport}
          onToggleLock={toggleObjectLock}
          selectedObject={selectedObject}
        />
      )}
      
      <div className="canvas-container">
        {isLoading ? (
          <div className="loading">
            <p>Loading canvas...</p>
            <p className="loading-hint">If loading persists, check your Firebase configuration in the .env file.</p>
          </div>
        ) : (
          <canvas ref={canvasRef} id="canvas" />
        )}
      </div>
      
      {isShareModalOpen && (
        <ShareModal 
          sceneId={sceneId} 
          onClose={toggleShareModal} 
        />
      )}
    </div>
  );
};

export default CanvasEditor;