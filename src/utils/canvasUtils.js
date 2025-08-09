/**
 * Utility functions for canvas operations
 */

/**
 * Converts canvas coordinates to grid coordinates for snap-to-grid functionality
 * @param {number} value - The coordinate value
 * @param {number} gridSize - The grid size
 * @returns {number} - The snapped coordinate value
 */
export const snapToGrid = (value, gridSize = 10) => {
  return Math.round(value / gridSize) * gridSize;
};

/**
 * Applies snap-to-grid to an object's position
 * @param {Object} obj - The fabric.js object
 * @param {number} gridSize - The grid size
 */
export const snapObjectToGrid = (obj, gridSize = 10) => {
  obj.set({
    left: snapToGrid(obj.left, gridSize),
    top: snapToGrid(obj.top, gridSize),
  });
};

/**
 * Creates a grid pattern on the canvas
 * @param {fabric.Canvas} canvas - The fabric.js canvas
 * @param {number} gridSize - The grid size
 * @param {string} gridColor - The grid color
 */
export const createGrid = (canvas, gridSize = 20, gridColor = '#e0e0e0') => {
  // Clear any existing grid
  const existingGrid = canvas.getObjects().filter(obj => obj.id === 'grid');
  existingGrid.forEach(obj => canvas.remove(obj));
  
  const width = canvas.width;
  const height = canvas.height;
  
  // Create vertical lines
  for (let i = 0; i <= width / gridSize; i++) {
    const line = new fabric.Line(
      [i * gridSize, 0, i * gridSize, height],
      {
        stroke: gridColor,
        selectable: false,
        evented: false,
        id: 'grid',
      }
    );
    canvas.add(line);
    canvas.sendToBack(line);
  }
  
  // Create horizontal lines
  for (let i = 0; i <= height / gridSize; i++) {
    const line = new fabric.Line(
      [0, i * gridSize, width, i * gridSize],
      {
        stroke: gridColor,
        selectable: false,
        evented: false,
        id: 'grid',
      }
    );
    canvas.add(line);
    canvas.sendToBack(line);
  }
};

/**
 * Generates a template for the canvas
 * @param {string} templateName - The name of the template
 * @returns {Object} - The template data
 */
export const getTemplate = (templateName) => {
  const templates = {
    blank: {
      objects: [],
      background: '#ffffff',
    },
    presentation: {
      objects: [
        {
          type: 'rect',
          left: 50,
          top: 50,
          width: 500,
          height: 100,
          fill: '#3498db',
        },
        {
          type: 'text',
          left: 300,
          top: 100,
          text: 'Presentation Title',
          fontSize: 40,
          fontFamily: 'Arial',
          fill: '#ffffff',
          originX: 'center',
          originY: 'center',
        },
        {
          type: 'rect',
          left: 50,
          top: 200,
          width: 500,
          height: 300,
          fill: '#ffffff',
          stroke: '#3498db',
          strokeWidth: 2,
        },
      ],
      background: '#f5f5f5',
    },
    poster: {
      objects: [
        {
          type: 'rect',
          left: 0,
          top: 0,
          width: 600,
          height: 800,
          fill: '#e74c3c',
        },
        {
          type: 'text',
          left: 300,
          top: 100,
          text: 'POSTER TITLE',
          fontSize: 50,
          fontFamily: 'Impact',
          fill: '#ffffff',
          originX: 'center',
          originY: 'center',
        },
        {
          type: 'circle',
          left: 300,
          top: 400,
          radius: 150,
          fill: '#ffffff',
          originX: 'center',
          originY: 'center',
        },
      ],
      background: '#ffffff',
    },
  };
  
  return templates[templateName] || templates.blank;
};

/**
 * Applies a template to the canvas
 * @param {fabric.Canvas} canvas - The fabric.js canvas
 * @param {string} templateName - The name of the template
 */
export const applyTemplate = (canvas, templateName) => {
  const template = getTemplate(templateName);
  
  // Clear the canvas
  canvas.clear();
  
  // Set background color
  canvas.setBackgroundColor(template.background, canvas.renderAll.bind(canvas));
  
  // Add template objects
  template.objects.forEach(obj => {
    let fabricObj;
    
    switch (obj.type) {
      case 'rect':
        fabricObj = new fabric.Rect(obj);
        break;
      case 'circle':
        fabricObj = new fabric.Circle(obj);
        break;
      case 'text':
        fabricObj = new fabric.Text(obj.text, obj);
        break;
      default:
        return;
    }
    
    canvas.add(fabricObj);
  });
  
  canvas.renderAll();
};