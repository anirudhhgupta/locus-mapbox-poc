import React from 'react';
import mapboxgl from 'mapbox-gl';

const DebugInfo = () => {
  const tokenExists = !!process.env.REACT_APP_MAPBOX_TOKEN;
  const tokenValid = process.env.REACT_APP_MAPBOX_TOKEN && 
                    process.env.REACT_APP_MAPBOX_TOKEN.startsWith('pk.');
  const mapboxglLoaded = !!mapboxgl && typeof mapboxgl.Map === 'function';

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      background: 'rgba(0,0,0,0.8)',
      color: 'white',
      padding: '10px',
      borderRadius: '5px',
      fontSize: '12px',
      zIndex: 10000
    }}>
      <div>Token: {tokenExists ? (tokenValid ? '✅ Valid' : '❌ Invalid format') : '❌ Missing'}</div>
      <div>MapBox GL: {mapboxglLoaded ? '✅ Loaded' : '❌ Not loaded'}</div>
      <div>Version: {mapboxgl.version || 'Unknown'}</div>
    </div>
  );
};

export default DebugInfo;