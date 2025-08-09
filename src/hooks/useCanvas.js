// import { useState, useEffect, useRef } from 'react';

// import debounce from 'lodash.debounce';
// import { saveCanvas, loadCanvas } from '../services/canvasService';

// import { fabric } from 'fabric';

// // Create a new canvas instance
// const canvas = new fabric.Canvas('canvas-id');

// // Add a rectangle
// canvas.add(
//   new fabric.Rect({
//     left: 100,
//     top: 100,
//     width: 100,
//     height: 100,
//     fill: 'red',
//   })
// );

// // Add a circle
// canvas.add(
//   new fabric.Circle({
//     left: 250,
//     top: 100,
//     radius: 50,
//     fill: 'blue',
//   })
// );

// // Add text
// canvas.add(
//   new fabric.Textbox('Hello, world!', {
//     left: 100,
//     top: 250,
//     fontSize: 24,
//     fill: 'green',
//   })
// );
// /**
//  * Custom hook to manage canvas operations
//  * @param {string} sceneId - The unique ID for the canvas
//  * @param {boolean} viewOnly - Whether the canvas is in view-only mode
//  * @returns {Object} - Canvas operations and state including storage status
//  */
// const useCanvas = (sceneId, viewOnly = false) => {
//   const canvasRef = useRef(null);
//   const fabricCanvasRef = useRef(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [selectedObject, setSelectedObject] = useState(null);
//   const [canvasHistory, setCanvasHistory] = useState([]);
//   const [historyIndex, setHistoryIndex] = useState(-1);
//   const [storageMode, setStorageMode] = useState('firebase'); // 'firebase' or 'local'
  
//   // Initialize the canvas
//   useEffect(() => {
//     if (!canvasRef.current) return;
    
//     // Set a timeout to prevent infinite loading
//     const loadingTimeout = setTimeout(() => {
//       if (isLoading) {
//         console.warn('Canvas loading timeout - forcing load completion');
//         setIsLoading(false);
//       }
//     }, 10000); // 10 seconds timeout
    
//     // Create a new Fabric.js canvas
//     const canvas = new fabric.Canvas(canvasRef.current, {
//       width: window.innerWidth,
//       height: window.innerHeight - 100, // Adjust for header/toolbar
//       backgroundColor: '#ffffff',
//       selection: !viewOnly, // Disable selection in view-only mode
//       interactive: !viewOnly, // Disable interaction in view-only mode
//     });
    
//     fabricCanvasRef.current = canvas;
    
//     // Load canvas data from Firestore or localStorage
//     const loadCanvasData = async () => {
//       setIsLoading(true);
//       try {
//         const result = await loadCanvas(sceneId);
        
//         // Update storage mode based on where data was loaded from
//         if (result.storageType) {
//           setStorageMode(result.storageType);
//         }
        
//         if (result.data) {
//           // Load the canvas data
//           canvas.loadFromJSON(result.data, () => {
//             canvas.renderAll();
//             setIsLoading(false);
//             // Initialize history with the loaded state
//             setCanvasHistory([JSON.stringify(canvas)]);
//             setHistoryIndex(0);
//           });
//         } else {
//           // No existing canvas data, just finish loading
//           setIsLoading(false);
//           // Initialize history with the empty state
//           setCanvasHistory([JSON.stringify(canvas)]);
//           setHistoryIndex(0);
//         }
//       } catch (error) {
//         console.error('Error loading canvas data:', error);
//         // Even if there's an error, we should stop loading and initialize with empty canvas
//         setIsLoading(false);
//         setCanvasHistory([JSON.stringify(canvas)]);
//         setHistoryIndex(0);
//       }
//     };
    
//     loadCanvasData();
    
//     // Set up event listeners
//     if (!viewOnly) {
//       // Object selection event
//       canvas.on('selection:created', (e) => {
//         setSelectedObject(e.selected[0]);
//       });
      
//       canvas.on('selection:updated', (e) => {
//         setSelectedObject(e.selected[0]);
//       });
      
//       canvas.on('selection:cleared', () => {
//         setSelectedObject(null);
//       });
      
//       // Object modification events for history
//       canvas.on('object:modified', () => {
//         saveCanvasState();
//       });
      
//       // Auto-save to Firestore when canvas changes
//       canvas.on('object:modified', debounceAutoSave);
//       canvas.on('object:added', debounceAutoSave);
//       canvas.on('object:removed', debounceAutoSave);
//     }
    
//     // Handle window resize
//     const handleResize = () => {
//       canvas.setWidth(window.innerWidth);
//       canvas.setHeight(window.innerHeight - 100);
//       canvas.renderAll();
//     };
    
//     window.addEventListener('resize', handleResize);
    
//     // Cleanup
//     return () => {
//       clearTimeout(loadingTimeout);
//       canvas.dispose();
//       window.removeEventListener('resize', handleResize);
//     };
//   }, [sceneId, viewOnly]);
  
//   // Save the current canvas state to history
//   const saveCanvasState = () => {
//     if (!fabricCanvasRef.current) return;
    
//     const canvas = fabricCanvasRef.current;
//     const currentState = JSON.stringify(canvas);
    
//     // Only save if the state has changed
//     if (canvasHistory[historyIndex] !== currentState) {
//       // Remove any future states if we're in the middle of the history
//       const newHistory = canvasHistory.slice(0, historyIndex + 1);
//       newHistory.push(currentState);
      
//       setCanvasHistory(newHistory);
//       setHistoryIndex(newHistory.length - 1);
//     }
//   };
  
//   // Debounced auto-save function
//   const debounceAutoSave = debounce(async () => {
//     if (!fabricCanvasRef.current) return;
    
//     const canvas = fabricCanvasRef.current;
//     const canvasData = JSON.stringify(canvas);
//     const result = await saveCanvas(sceneId, canvasData);
    
//     // Check if we're using localStorage fallback
//     if (result && result.storageType === 'local' && storageMode !== 'local') {
//       setStorageMode('local');
//     }
//   }, 1000); // 1 second debounce
  
//   // Add a shape to the canvas
//   const addShape = (type) => {
//     if (!fabricCanvasRef.current || viewOnly) return;
    
//     const canvas = fabricCanvasRef.current;
//     let object;
    
//     switch (type) {
//       case 'rectangle':
//         object = new fabric.Rect({
//           left: 100,
//           top: 100,
//           width: 100,
//           height: 100,
//           fill: '#3498db',
//           stroke: '#2980b9',
//           strokeWidth: 2,
//         });
//         break;
//       case 'circle':
//         object = new fabric.Circle({
//           left: 100,
//           top: 100,
//           radius: 50,
//           fill: '#e74c3c',
//           stroke: '#c0392b',
//           strokeWidth: 2,
//         });
//         break;
//       default:
//         return;
//     }
    
//     canvas.add(object);
//     canvas.setActiveObject(object);
//     saveCanvasState();
//     debounceAutoSave();
//   };
  
//   // Add text to the canvas
//   const addText = (text = 'Text') => {
//     if (!fabricCanvasRef.current || viewOnly) return;
    
//     const canvas = fabricCanvasRef.current;
//     const textObject = new fabric.IText(text, {
//       left: 100,
//       top: 100,
//       fontFamily: 'Arial',
//       fontSize: 30,
//       fill: '#333333',
//     });
    
//     canvas.add(textObject);
//     canvas.setActiveObject(textObject);
//     saveCanvasState();
//     debounceAutoSave();
//   };
  
//   // Enable drawing mode
//   const enableDrawingMode = () => {
//     if (!fabricCanvasRef.current || viewOnly) return;
    
//     const canvas = fabricCanvasRef.current;
//     canvas.isDrawingMode = true;
//     canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
//     canvas.freeDrawingBrush.width = 5;
//     canvas.freeDrawingBrush.color = '#27ae60';
//   };
  
//   // Disable drawing mode
//   const disableDrawingMode = () => {
//     if (!fabricCanvasRef.current || viewOnly) return;
    
//     const canvas = fabricCanvasRef.current;
//     canvas.isDrawingMode = false;
//   };
  
//   // Delete selected object
//   const deleteSelected = () => {
//     if (!fabricCanvasRef.current || viewOnly) return;
    
//     const canvas = fabricCanvasRef.current;
//     const activeObject = canvas.getActiveObject();
    
//     if (activeObject) {
//       canvas.remove(activeObject);
//       setSelectedObject(null);
//       saveCanvasState();
//       debounceAutoSave();
//     }
//   };
  
//   // Change color of selected object
//   const changeObjectColor = (color) => {
//     if (!fabricCanvasRef.current || viewOnly) return;
    
//     const canvas = fabricCanvasRef.current;
//     const activeObject = canvas.getActiveObject();
    
//     if (activeObject) {
//       activeObject.set('fill', color);
//       canvas.renderAll();
//       saveCanvasState();
//       debounceAutoSave();
//     }
//   };
  
//   // Undo last action
//   const undo = () => {
//     if (!fabricCanvasRef.current || viewOnly || historyIndex <= 0) return;
    
//     const canvas = fabricCanvasRef.current;
//     const newIndex = historyIndex - 1;
    
//     canvas.loadFromJSON(canvasHistory[newIndex], () => {
//       canvas.renderAll();
//       setHistoryIndex(newIndex);
//       debounceAutoSave();
//     });
//   };
  
//   // Redo last undone action
//   const redo = () => {
//     if (!fabricCanvasRef.current || viewOnly || historyIndex >= canvasHistory.length - 1) return;
    
//     const canvas = fabricCanvasRef.current;
//     const newIndex = historyIndex + 1;
    
//     canvas.loadFromJSON(canvasHistory[newIndex], () => {
//       canvas.renderAll();
//       setHistoryIndex(newIndex);
//       debounceAutoSave();
//     });
//   };
  
//   // Export canvas as image
//   const exportCanvas = (format = 'png') => {
//     if (!fabricCanvasRef.current) return null;
    
//     const canvas = fabricCanvasRef.current;
//     let dataUrl;
    
//     if (format === 'svg') {
//       const svg = canvas.toSVG();
//       const blob = new Blob([svg], { type: 'image/svg+xml' });
//       dataUrl = URL.createObjectURL(blob);
//     } else {
//       dataUrl = canvas.toDataURL({
//         format: 'png',
//         quality: 1
//       });
//     }
    
//     return dataUrl;
//   };
  
//   // Toggle object lock
//   const toggleObjectLock = () => {
//     if (!fabricCanvasRef.current || viewOnly) return;
    
//     const canvas = fabricCanvasRef.current;
//     const activeObject = canvas.getActiveObject();
    
//     if (activeObject) {
//       const isLocked = activeObject.lockMovementX && activeObject.lockMovementY;
      
//       activeObject.set({
//         lockMovementX: !isLocked,
//         lockMovementY: !isLocked,
//         lockRotation: !isLocked,
//         lockScalingX: !isLocked,
//         lockScalingY: !isLocked,
//       });
      
//       canvas.renderAll();
//       saveCanvasState();
//       debounceAutoSave();
//     }
//   };
  
//   return {
//     canvasRef,
//     isLoading,
//     selectedObject,
//     addShape,
//     addText,
//     enableDrawingMode,
//     disableDrawingMode,
//     deleteSelected,
//     changeObjectColor,
//     undo,
//     redo,
//     exportCanvas,
//     toggleObjectLock,
//     storageMode,
//   };
// };

// export default useCanvas;


import { useState, useEffect, useRef } from 'react';
import debounce from 'lodash.debounce';
import { saveCanvas, loadCanvas } from '../services/canvasService';
import {
  Canvas,
  Rect,
  Circle,
  IText,
  PencilBrush
} from 'fabric';

/**
 * Custom hook to manage canvas operations
 * @param {string} sceneId - The unique ID for the canvas
 * @param {boolean} viewOnly - Whether the canvas is in view-only mode
 * @returns {Object} - Canvas operations and state including storage status
 */
const useCanvas = (sceneId, viewOnly = false) => {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedObject, setSelectedObject] = useState(null);
  const [canvasHistory, setCanvasHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [storageMode, setStorageMode] = useState('firebase'); // 'firebase' or 'local'

  // Initialize the canvas
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new Canvas(canvasRef.current, {
      width: window.innerWidth,
      height: window.innerHeight - 100, // adjust for header/toolbar
      backgroundColor: '#ffffff',
      selection: !viewOnly,
    });

    fabricCanvasRef.current = canvas;

    // Load existing data
    const loadCanvasData = async () => {
      setIsLoading(true);
      try {
        const result = await loadCanvas(sceneId);

        if (result.storageType) setStorageMode(result.storageType);

        if (result.data) {
          canvas.loadFromJSON(result.data, () => {
            canvas.renderAll();
            finishInit();
          });
        } else {
          finishInit();
        }
      } catch (error) {
        console.error('Error loading canvas data:', error);
        finishInit();
      }
    };

    const finishInit = () => {
      setIsLoading(false);
      setCanvasHistory([JSON.stringify(canvas)]);
      setHistoryIndex(0);
    };

    loadCanvasData();

    if (!viewOnly) {
      canvas.on('selection:created', (e) => {
        setSelectedObject(e.selected?.[0] || null);
      });

      canvas.on('selection:updated', (e) => {
        setSelectedObject(e.selected?.[0] || null);
      });

      canvas.on('selection:cleared', () => {
        setSelectedObject(null);
      });

      canvas.on('object:modified', saveCanvasState);
      canvas.on('object:modified', debounceAutoSave);
      canvas.on('object:added', debounceAutoSave);
      canvas.on('object:removed', debounceAutoSave);
    }

    const handleResize = () => {
      canvas.setWidth(window.innerWidth);
      canvas.setHeight(window.innerHeight - 100);
      canvas.renderAll();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      canvas.dispose();
      window.removeEventListener('resize', handleResize);
    };
  }, [sceneId, viewOnly]);

  const saveCanvasState = () => {
    if (!fabricCanvasRef.current) return;

    const canvas = fabricCanvasRef.current;
    const currentState = JSON.stringify(canvas);

    if (canvasHistory[historyIndex] !== currentState) {
      const newHistory = canvasHistory.slice(0, historyIndex + 1);
      newHistory.push(currentState);
      setCanvasHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    }
  };

  const debounceAutoSave = debounce(async () => {
    if (!fabricCanvasRef.current) return;

    const canvas = fabricCanvasRef.current;
    const canvasData = JSON.stringify(canvas);
    const result = await saveCanvas(sceneId, canvasData);

    if (result?.storageType === 'local' && storageMode !== 'local') {
      setStorageMode('local');
    }
  }, 1000);

  const addShape = (type) => {
    if (!fabricCanvasRef.current || viewOnly) return;

    const canvas = fabricCanvasRef.current;
    let object;

    switch (type) {
      case 'rectangle':
        object = new Rect({
          left: 100,
          top: 100,
          width: 100,
          height: 100,
          fill: '#3498db',
          stroke: '#2980b9',
          strokeWidth: 2,
        });
        break;
      case 'circle':
        object = new Circle({
          left: 100,
          top: 100,
          radius: 50,
          fill: '#e74c3c',
          stroke: '#c0392b',
          strokeWidth: 2,
        });
        break;
      default:
        return;
    }

    canvas.add(object);
    canvas.setActiveObject(object);
    saveCanvasState();
    debounceAutoSave();
  };

  const addText = (text = 'Text') => {
    if (!fabricCanvasRef.current || viewOnly) return;

    const canvas = fabricCanvasRef.current;
    const textObject = new IText(text, {
      left: 100,
      top: 100,
      fontFamily: 'Arial',
      fontSize: 30,
      fill: '#333333',
    });

    canvas.add(textObject);
    canvas.setActiveObject(textObject);
    saveCanvasState();
    debounceAutoSave();
  };

  const enableDrawingMode = () => {
    if (!fabricCanvasRef.current || viewOnly) return;

    const canvas = fabricCanvasRef.current;
    canvas.isDrawingMode = true;
    canvas.freeDrawingBrush = new PencilBrush(canvas);
    canvas.freeDrawingBrush.width = 5;
    canvas.freeDrawingBrush.color = '#27ae60';
  };

  const disableDrawingMode = () => {
    if (!fabricCanvasRef.current || viewOnly) return;
    fabricCanvasRef.current.isDrawingMode = false;
  };

  const deleteSelected = () => {
    if (!fabricCanvasRef.current || viewOnly) return;

    const canvas = fabricCanvasRef.current;
    const activeObject = canvas.getActiveObject();

    if (activeObject) {
      canvas.remove(activeObject);
      setSelectedObject(null);
      saveCanvasState();
      debounceAutoSave();
    }
  };

  const changeObjectColor = (color) => {
    if (!fabricCanvasRef.current || viewOnly) return;

    const canvas = fabricCanvasRef.current;
    const activeObject = canvas.getActiveObject();

    if (activeObject) {
      activeObject.set('fill', color);
      canvas.renderAll();
      saveCanvasState();
      debounceAutoSave();
    }
  };

  const undo = () => {
    if (!fabricCanvasRef.current || viewOnly || historyIndex <= 0) return;

    const canvas = fabricCanvasRef.current;
    const newIndex = historyIndex - 1;

    canvas.loadFromJSON(canvasHistory[newIndex], () => {
      canvas.renderAll();
      setHistoryIndex(newIndex);
      debounceAutoSave();
    });
  };

  const redo = () => {
    if (!fabricCanvasRef.current || viewOnly || historyIndex >= canvasHistory.length - 1) return;

    const canvas = fabricCanvasRef.current;
    const newIndex = historyIndex + 1;

    canvas.loadFromJSON(canvasHistory[newIndex], () => {
      canvas.renderAll();
      setHistoryIndex(newIndex);
      debounceAutoSave();
    });
  };

  const exportCanvas = (format = 'png') => {
    if (!fabricCanvasRef.current) return null;

    const canvas = fabricCanvasRef.current;
    if (format === 'svg') {
      const svg = canvas.toSVG();
      return URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    }
    return canvas.toDataURL({ format: 'png', quality: 1 });
  };

  const toggleObjectLock = () => {
    if (!fabricCanvasRef.current || viewOnly) return;

    const canvas = fabricCanvasRef.current;
    const activeObject = canvas.getActiveObject();

    if (activeObject) {
      const isLocked = activeObject.lockMovementX && activeObject.lockMovementY;

      activeObject.set({
        lockMovementX: !isLocked,
        lockMovementY: !isLocked,
        lockRotation: !isLocked,
        lockScalingX: !isLocked,
        lockScalingY: !isLocked,
      });

      canvas.renderAll();
      saveCanvasState();
      debounceAutoSave();
    }
  };

  return {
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
    storageMode,
  };
};

export default useCanvas;
