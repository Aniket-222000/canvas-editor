import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import './App.css';
import CanvasEditor from './components/CanvasEditor';

function App() {
  // Generate a new scene ID for the root path
  const generateNewSceneId = () => {
    return uuidv4();
  };

  return (
    <div className="App">
      <Routes>
        {/* Redirect from root to a new canvas with generated ID */}
        <Route 
          path="/" 
          element={<Navigate to={`/canvas/${generateNewSceneId()}`} replace />} 
        />
        {/* Canvas editor route with scene ID parameter */}
        <Route path="/canvas/:sceneId" element={<CanvasEditor />} />
      </Routes>
    </div>
  );
}

export default App;