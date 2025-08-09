# Canvas Editor - Stateless 2D Editor with Shareable Links

## What I Built

A lightweight, web-based canvas editor where anyone can add and edit shapes/text, and share the canvas via a public link. The application is built as a "mini Canva" that lives behind a link, with no login required.

### Core Features

1. **Canvas Editor (Fabric.js)**
   - Add rectangles, circles, text, and use a Pen tool
   - Move, resize, rotate, and delete objects
   - Edit text or colors of selected objects

2. **Scene Management (Stateless URL System)**
   - When a user opens `/`, a new scene ID is generated and redirects to `/canvas/:id`
   - Canvas state is saved in Firestore under that scene ID with auto-save
   - When `/canvas/:id` is opened, the corresponding canvas state is loaded
   - All updates are saved back to Firestore in real-time (with debounce to reduce writes)

3. **Shareability**
   - "Share Canvas" button provides both editable and view-only links
   - Anyone with the link can access and edit the canvas — no login needed

### Bonus Features

- **Undo/Redo**: Support for reversing recent actions
- **Export**: Users can export the canvas as PNG or SVG
- **View-only Mode**: Canvas can be loaded in read-only mode via `?viewOnly=true`
- **Object Locking**: Lock/unlock objects to prevent accidental edits

## Trade-offs Made

1. **Stateless vs. User Accounts**
   - Chose a stateless approach for simplicity and ease of sharing
   - Trade-off: No user-specific features like personal galleries or access control

2. **Real-time Updates vs. Performance**
   - Implemented debounced auto-save to balance real-time updates with Firestore write limits
   - Trade-off: Small delay in syncing changes across multiple users viewing the same canvas

3. **Feature Set vs. Complexity**
   - Focused on core drawing and editing features rather than advanced design tools
   - Trade-off: Simpler UX but fewer advanced features compared to full design tools

4. **Canvas Size vs. Performance**
   - Fixed canvas size that adjusts to window dimensions for simplicity
   - Trade-off: No infinite canvas or zooming capabilities

## Setup and Installation

### Prerequisites

- Node.js and npm installed
- Firebase account and project

### Installation Steps

1. Clone the repository
   ```
   git clone <repository-url>
   cd canvas-editor
   ```

2. Install dependencies
   ```
   npm install
   ```

3. Configure Firebase
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Firestore database
   - Copy `.env.example` to `.env` and update with your Firebase project details:
     ```
     cp .env.example .env
     ```
   - Edit the `.env` file with your Firebase configuration values

4. Start the development server
   ```
   npm start
   ```

5. Build for production
   ```
   npm run build
   ```

## Deployment

The application can be deployed using Firebase Hosting, Vercel, or any other static site hosting service:

### Firebase Hosting

1. Install Firebase CLI
   ```
   npm install -g firebase-tools
   ```

2. Login to Firebase
   ```
   firebase login
   ```

3. Initialize Firebase in your project
   ```
   firebase init
   ```

4. Deploy to Firebase
   ```
   firebase deploy
   ```

## Troubleshooting

### Node.js and npm not recognized

If you encounter errors like `'npm' is not recognized as an internal or external command`, you need to install Node.js:

1. Download and install Node.js from [nodejs.org](https://nodejs.org/)
2. Restart your terminal/command prompt after installation
3. Verify installation with:
   ```
   node -v
   npm -v
   ```

### Firebase Configuration Issues

If you encounter issues with Firebase:

1. Ensure your Firestore database is created in test mode or with appropriate security rules
2. Verify all environment variables in your `.env` file match your Firebase project
3. Check browser console for any Firebase-related errors

## Future Enhancements

- Collaborative editing with multiple users in real-time
- More shape options and drawing tools
- Templates for starting new canvases
- Custom fonts and more styling options
- Mobile-responsive design for touch devices


<!-- 
You can deploy now or later. To deploy now, open a terminal window, then navigate to or create a root directory for your web app.

Sign in to Google
firebase login
Initiate your project
Run this command from your app's root directory:

firebase init
When you're ready, deploy your web app
Put your static files (e.g., HTML, CSS, JS) in your app's deploy directory (the default is "public"). Then, run this command from your app's root directory:

firebase deploy
After deploying, view your app at canvas-editor-ee3cc.web.app

Need help? Check out the Hosting docs -->