import React, { useState } from 'react';
import './ShareModal.css';

const ShareModal = ({ sceneId, onClose }) => {
  const [copied, setCopied] = useState(false);
  
  // Generate the shareable link
  const shareableLink = `${window.location.origin}/canvas/${sceneId}`;
  const viewOnlyLink = `${window.location.origin}/canvas/${sceneId}?viewOnly=true`;
  
  // Copy link to clipboard
  const copyToClipboard = (link) => {
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  
  return (
    <div className="share-modal">
      <div className="share-modal-content">
        <h2>Share Canvas</h2>
        <p>Anyone with these links can access this canvas:</p>
        
        <div className="share-section">
          <h3>Editable Link</h3>
          <div className="share-link-container">
            <input 
              type="text" 
              value={shareableLink} 
              readOnly 
            />
            <button 
              onClick={() => copyToClipboard(shareableLink)}
              title="Copy to clipboard"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
        
        <div className="share-section">
          <h3>View-Only Link</h3>
          <div className="share-link-container">
            <input 
              type="text" 
              value={viewOnlyLink} 
              readOnly 
            />
            <button 
              onClick={() => copyToClipboard(viewOnlyLink)}
              title="Copy to clipboard"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
        
        <button className="close-button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default ShareModal;