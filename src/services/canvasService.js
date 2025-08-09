import { db } from './firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

// Collection name for canvas data
const CANVAS_COLLECTION = 'canvases';

/**
 * Save canvas data to Firestore or localStorage as fallback
 * @param {string} sceneId - The unique ID for the canvas
 * @param {Object} canvasData - The canvas data to save
 * @returns {Promise<boolean>} - Whether the save was successful
 */
export const saveCanvas = async (sceneId, canvasData) => {
  try {
    const canvasRef = doc(db, CANVAS_COLLECTION, sceneId);
    await setDoc(canvasRef, {
      data: canvasData,
      updatedAt: new Date().toISOString(),
    });
    return { success: true, storageType: 'firebase' };
  } catch (error) {
    console.error('Error saving canvas to Firebase:', error);
    // Fallback to localStorage
    try {
      localStorage.setItem(`canvas_${sceneId}`, canvasData);
      console.log('Canvas saved to localStorage as fallback');
      return { success: true, storageType: 'local' };
    } catch (localError) {
      console.error('Error saving to localStorage:', localError);
      return { success: false };
    }
  }
};

/**
 * Load canvas data from Firestore or localStorage as fallback
 * @param {string} sceneId - The unique ID for the canvas
 * @returns {Promise<Object|null>} - The canvas data or null if not found
 */
export const loadCanvas = async (sceneId) => {
  try {
    const canvasRef = doc(db, CANVAS_COLLECTION, sceneId);
    const canvasSnap = await getDoc(canvasRef);
    
    if (canvasSnap.exists()) {
      return { data: canvasSnap.data().data, storageType: 'firebase' };
    } else {
      // Check localStorage as fallback
      const localData = localStorage.getItem(`canvas_${sceneId}`);
      if (localData) {
        console.log('Canvas loaded from localStorage');
        return { data: localData, storageType: 'local' };
      }
      // Return null if no canvas data exists for this ID
      return { data: null, storageType: null };
    }
  } catch (error) {
    console.error('Error loading canvas from Firebase:', error);
    // Check if this is a Firebase configuration error
    if (error.code === 'app/invalid-app-credential' || 
        error.code === 'app/invalid-api-key' || 
        error.message.includes('Firebase')) {
      console.warn('Firebase configuration issue detected. Using local canvas mode.');
    }
    
    // Try to load from localStorage as fallback
    try {
      const localData = localStorage.getItem(`canvas_${sceneId}`);
      if (localData) {
        console.log('Canvas loaded from localStorage as fallback');
        return { data: localData, storageType: 'local' };
      }
    } catch (localError) {
      console.error('Error loading from localStorage:', localError);
    }
    
    return { data: null, storageType: null };
  }
};