import React, { useRef, useEffect, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// Simple map test to isolate the rendering issue
mapboxgl.accessToken = process.env.REACT_APP_MAPBOX_TOKEN;

function SimpleMapTest() {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [status, setStatus] = useState('Initializing...');

  useEffect(() => {
    if (map.current) return; // initialize map only once

    const initMap = async () => {
      try {
        setStatus('Checking token...');
        console.log('=== SIMPLE MAP TEST ===');
        console.log('Token exists:', !!mapboxgl.accessToken);
        console.log('Container:', mapContainer.current);
        console.log('Container dimensions:', {
          width: mapContainer.current?.offsetWidth,
          height: mapContainer.current?.offsetHeight,
          clientWidth: mapContainer.current?.clientWidth,
          clientHeight: mapContainer.current?.clientHeight
        });

        // Test token
        const tokenTest = await fetch(`https://api.mapbox.com/styles/v1/mapbox/streets-v11?access_token=${mapboxgl.accessToken}`);
        console.log('Token test result:', tokenTest.status);

        if (!tokenTest.ok) {
          throw new Error(`Token invalid: ${tokenTest.status}`);
        }

        setStatus('Creating basic map...');

        map.current = new mapboxgl.Map({
          container: mapContainer.current,
          style: 'mapbox://styles/mapbox/streets-v11',
          center: [72.8777, 19.0760], // Mumbai
          zoom: 12
        });

        console.log('Map created:', map.current);

        map.current.on('load', () => {
          console.log('=== MAP LOADED ===');
          console.log('Style loaded:', map.current.isStyleLoaded());
          console.log('Canvas element:', map.current.getCanvas());
          console.log('Canvas dimensions:', {
            width: map.current.getCanvas()?.width,
            height: map.current.getCanvas()?.height
          });
          setStatus('Map loaded successfully!');
        });

        map.current.on('error', (e) => {
          console.error('Map error:', e);
          setStatus(`Error: ${e.error?.message || 'Unknown error'}`);
        });

      } catch (error) {
        console.error('Init error:', error);
        setStatus(`Failed: ${error.message}`);
      }
    };

    setTimeout(initMap, 100);

    return () => map.current?.remove();
  }, []);

  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
      <div style={{
        position: 'absolute',
        top: '10px',
        left: '10px',
        background: 'white',
        padding: '10px',
        zIndex: 1000,
        borderRadius: '5px',
        fontFamily: 'monospace'
      }}>
        Status: {status}
      </div>
      <div 
        ref={mapContainer} 
        style={{ 
          width: '100%', 
          height: '100%',
          background: 'lightblue',
          border: '3px solid green'
        }} 
      />
    </div>
  );
}

export default SimpleMapTest;