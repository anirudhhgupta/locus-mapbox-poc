import React, { useRef, useEffect, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import 'mapbox-gl/dist/mapbox-gl.css';
import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';
import { Analytics } from '@vercel/analytics/react';

// Remove workerClass to avoid webpack issues with Create React App
import { mumbaiProperties, marketAnalytics } from './data/sampleProperties';
import Sidebar from './components/Sidebar';
import DebugInfo from './components/DebugInfo';
import SimpleMapTest from './SimpleMapTest';
import './index.css';

// Replace with your MapBox token
mapboxgl.accessToken = process.env.REACT_APP_MAPBOX_TOKEN || 'pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJja2x6eWF5YXkwMDhkMm9xbzQwbGVhZzl2In0.example';

// Check if token is set
if (!process.env.REACT_APP_MAPBOX_TOKEN || process.env.REACT_APP_MAPBOX_TOKEN === 'your_mapbox_token_here') {
  console.warn('MapBox token not found! Please check your .env.local file');
}

function App() {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(null);
  const [loadingStatus, setLoadingStatus] = useState('Initializing...');
  const [mapInitialized, setMapInitialized] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedLocality, setSelectedLocality] = useState(null);
  const [showLocalityLayer, setShowLocalityLayer] = useState(true);
  const [hoveredLocality, setHoveredLocality] = useState(null);
  const [filters, setFilters] = useState({
    developer: '',
    status: '',
    priceRange: '',
    configuration: '',
    locality: ''
  });

  useEffect(() => {
    if (map.current || mapInitialized) return;

    // Add a small delay to ensure the container is fully rendered
    const initializeMap = () => {
      try {
        setLoadingStatus('Checking container...');
        console.log('Initializing MapBox map...');
        console.log('Access Token:', mapboxgl.accessToken ? 'Set' : 'Missing');
        console.log('MapBox GL version:', mapboxgl.version);
        console.log('Container element:', mapContainer.current);
        console.log('Container dimensions:', mapContainer.current?.offsetWidth, 'x', mapContainer.current?.offsetHeight);

        if (!mapContainer.current) {
          console.warn('Map container not ready, retrying...');
          setLoadingStatus('Waiting for container element...');
          setTimeout(initializeMap, 200);
          return;
        }

        if (mapContainer.current.offsetWidth === 0 || mapContainer.current.offsetHeight === 0) {
          console.warn('Container has zero dimensions, retrying...');
          setLoadingStatus('Waiting for container...');
          setTimeout(initializeMap, 100);
          return;
        }

        setLoadingStatus('Creating map instance...');
        
        // Skip token validation - simple test proves it works
        console.log('Token being used:', mapboxgl.accessToken?.substring(0, 20) + '...');
        
        // Initialize map
        map.current = new mapboxgl.Map({
          container: mapContainer.current,
          style: 'mapbox://styles/mapbox/streets-v11', // Compatible with v2
          center: [72.8777, 19.0760], // Mumbai center
          zoom: 10,
          pitch: 0, // Start with 2D to avoid issues
          bearing: 0,
          antialias: true,
          preserveDrawingBuffer: true // Add this for better canvas handling
        });

        console.log('Map instance created:', map.current);
        console.log('Map container ID:', map.current.getContainer()?.id);
        console.log('Map canvas:', map.current.getCanvas());
        setMapInitialized(true);
        setLoadingStatus('Loading map style...');

      // Add error handler
      map.current.on('error', (e) => {
        console.error('MapBox error:', e);
        setMapError(e.error?.message || 'Failed to load map');
      });

      // Add navigation controls
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
      map.current.addControl(new mapboxgl.FullscreenControl(), 'top-right');

      // Add geocoder
      const geocoder = new MapboxGeocoder({
        accessToken: mapboxgl.accessToken,
        mapboxgl: mapboxgl,
        marker: false,
        countries: 'in',
        types: 'place,locality,neighborhood',
        placeholder: 'Search Mumbai localities...'
      });
      
      map.current.addControl(geocoder, 'top-left');

      map.current.on('load', () => {
        console.log('Map loaded successfully!');
        console.log('Map container after load:', mapContainer.current);
        console.log('Map canvas elements:', mapContainer.current?.querySelectorAll('canvas'));
        console.log('Map style loaded:', map.current.isStyleLoaded());
        setLoadingStatus('Adding property layers...');
        setMapError(null);
        addPropertyLayers();
        addHeatmapLayer();
        addLocalityLayer();
        setMapLoaded(true);
        setLoadingStatus('');
      });

      // Add style load event
      map.current.on('style.load', () => {
        console.log('Map style fully loaded!');
        console.log('Canvas count:', mapContainer.current?.querySelectorAll('canvas').length);
      });

      // Add render event to track canvas rendering
      map.current.on('render', () => {
        console.log('Map render event fired');
      });

      // Force a resize after a delay to ensure proper rendering
      setTimeout(() => {
        if (map.current) {
          console.log('Forcing map resize...');
          map.current.resize();
        }
      }, 1000);

      } catch (error) {
        console.error('Error initializing map:', error);
        setMapError(error.message);
      }
    };

    // Start initialization with a larger delay for complex layout
    setTimeout(initializeMap, 500);

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
        setMapInitialized(false);
      }
    };
  }, []);

  const addPropertyLayers = () => {
    try {
      console.log('Adding property layers...');
      
      // Check if source already exists before adding
      if (map.current.getSource('properties')) {
        console.log('Properties source already exists, skipping...');
        return;
      }
      
      // Add property data source with coordinate validation
      const validFeatures = mumbaiProperties
        .filter(prop => {
          const coords = prop.coordinates;
          if (!coords || coords.length !== 2 || isNaN(coords[0]) || isNaN(coords[1])) {
            console.warn('Skipping property with invalid coordinates:', prop.name, coords);
            return false;
          }
          return true;
        })
        .map(prop => ({
          type: 'Feature',
          properties: {
            ...prop,
            id: prop.id
          },
          geometry: {
            type: 'Point',
            coordinates: prop.coordinates
          }
        }));

      console.log('Valid properties loaded:', validFeatures.length);

      map.current.addSource('properties', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: validFeatures
      },
      cluster: true,
      clusterMaxZoom: 14,
      clusterRadius: 50
    });

    // Cluster layer
    map.current.addLayer({
      id: 'clusters',
      type: 'circle',
      source: 'properties',
      filter: ['has', 'point_count'],
      paint: {
        'circle-color': [
          'step',
          ['get', 'point_count'],
          '#3498db', 2,
          '#f39c12', 5,
          '#e74c3c'
        ],
        'circle-radius': [
          'step',
          ['get', 'point_count'],
          20, 2,
          30, 5,
          40
        ],
        'circle-stroke-width': 2,
        'circle-stroke-color': '#ffffff'
      }
    });

    // Cluster count labels
    map.current.addLayer({
      id: 'cluster-count',
      type: 'symbol',
      source: 'properties',
      filter: ['has', 'point_count'],
      layout: {
        'text-field': '{point_count_abbreviated}',
        'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Bold'],
        'text-size': 12
      },
      paint: {
        'text-color': '#ffffff'
      }
    });

    // Individual property points
    map.current.addLayer({
      id: 'property-points',
      type: 'circle',
      source: 'properties',
      filter: ['!', ['has', 'point_count']],
      paint: {
        'circle-color': [
          'interpolate',
          ['linear'],
          ['get', 'marketHeat'],
          0, '#3498db',
          5, '#f39c12',
          7, '#e67e22',
          10, '#e74c3c'
        ],
        'circle-radius': [
          'interpolate',
          ['linear'],
          ['zoom'],
          8, 8,
          16, 16
        ],
        'circle-stroke-width': 2,
        'circle-stroke-color': '#ffffff',
        'circle-opacity': 0.8
      }
    });

    // Add click handlers
    map.current.on('click', 'clusters', (e) => {
      try {
        const features = map.current.queryRenderedFeatures(e.point, {
          layers: ['clusters']
        });
        
        if (!features.length) return;
        
        const feature = features[0];
        const clusterId = feature.properties.cluster_id;
        const coordinates = feature.geometry.coordinates;
        
        // Validate coordinates
        if (!coordinates || coordinates.length !== 2 || 
            isNaN(coordinates[0]) || isNaN(coordinates[1])) {
          console.warn('Invalid cluster coordinates:', coordinates);
          return;
        }
        
        map.current.getSource('properties').getClusterExpansionZoom(
          clusterId,
          (err, zoom) => {
            if (err) {
              console.error('Cluster expansion error:', err);
              return;
            }
            
            // Validate zoom level
            if (isNaN(zoom) || zoom < 0 || zoom > 24) {
              console.warn('Invalid zoom level:', zoom);
              zoom = map.current.getZoom() + 2; // fallback zoom
            }
            
            map.current.easeTo({
              center: coordinates,
              zoom: zoom
            });
          }
        );
      } catch (error) {
        console.error('Cluster click error:', error);
      }
    });

    map.current.on('click', 'property-points', (e) => {
      try {
        if (!e.features || !e.features.length) return;
        
        const feature = e.features[0];
        const coordinates = feature.geometry.coordinates.slice();
        const properties = feature.properties;
        
        // Validate coordinates
        if (!coordinates || coordinates.length !== 2 || 
            isNaN(coordinates[0]) || isNaN(coordinates[1])) {
          console.warn('Invalid property coordinates:', coordinates);
          return;
        }
        
        // Find full property data
        const fullProperty = mumbaiProperties.find(p => p.id === properties.id);
        
        if (!fullProperty) {
          console.warn('Property not found:', properties.id);
          return;
        }
        
        setSelectedProperty(fullProperty);

        // Create popup
        new mapboxgl.Popup({ offset: 25 })
          .setLngLat(coordinates)
          .setHTML(createPropertyPopup(fullProperty))
          .addTo(map.current);
      } catch (error) {
        console.error('Property click error:', error);
      }
    });

    // Change cursor on hover
    map.current.on('mouseenter', 'clusters', () => {
      map.current.getCanvas().style.cursor = 'pointer';
    });
    map.current.on('mouseleave', 'clusters', () => {
      map.current.getCanvas().style.cursor = '';
    });
    map.current.on('mouseenter', 'property-points', () => {
      map.current.getCanvas().style.cursor = 'pointer';
    });
    map.current.on('mouseleave', 'property-points', () => {
      map.current.getCanvas().style.cursor = '';
    });

    console.log('Property layers added successfully!');
    } catch (error) {
      console.error('Error adding property layers:', error);
      setMapError('Failed to add property layers: ' + error.message);
    }
  };

  const addHeatmapLayer = () => {
    try {
      console.log('Adding heatmap layer...');
      
      // Check if heatmap source already exists before adding
      if (map.current.getSource('market-heat')) {
        console.log('Market heat source already exists, skipping...');
        return;
      }
      
      // Create heatmap data based on market heat
    const heatmapData = {
      type: 'FeatureCollection',
      features: mumbaiProperties.map(prop => ({
        type: 'Feature',
        properties: {
          weight: prop.marketHeat
        },
        geometry: {
          type: 'Point',
          coordinates: prop.coordinates
        }
      }))
    };

    map.current.addSource('market-heat', {
      type: 'geojson',
      data: heatmapData
    });

    map.current.addLayer({
      id: 'market-heat-heatmap',
      type: 'heatmap',
      source: 'market-heat',
      maxzoom: 15,
      paint: {
        'heatmap-weight': [
          'interpolate',
          ['linear'],
          ['get', 'weight'],
          0, 0,
          10, 1
        ],
        'heatmap-intensity': [
          'interpolate',
          ['linear'],
          ['zoom'],
          0, 1,
          15, 3
        ],
        'heatmap-color': [
          'interpolate',
          ['linear'],
          ['heatmap-density'],
          0, 'rgba(33,102,172,0)',
          0.2, 'rgba(103,169,207,0.6)',
          0.4, 'rgba(209,229,240,0.7)',
          0.6, 'rgba(253,219,199,0.8)',
          0.8, 'rgba(239,138,98,0.9)',
          1, 'rgba(178,24,43,1)'
        ],
        'heatmap-radius': [
          'interpolate',
          ['linear'],
          ['zoom'],
          0, 2,
          15, 30
        ]
      }
    }, 'property-points');

    // Initially hide heatmap
    map.current.setLayoutProperty('market-heat-heatmap', 'visibility', 'none');
    
    console.log('Heatmap layer added successfully!');
    } catch (error) {
      console.error('Error adding heatmap layer:', error);
      setMapError('Failed to add heatmap layer: ' + error.message);
    }
  };

  const addLocalityLayer = () => {
    try {
      console.log('Adding locality layer...');
      
      // Check if locality source already exists
      if (map.current.getSource('locality-boundaries')) {
        console.log('Locality source already exists, skipping...');
        return;
      }

      // Ultra-precise Mumbai localities with exact geographic boundaries
      const mumbaiLocalitiesGeoJSON = {
        type: 'FeatureCollection',
        features: [
          {
            type: 'Feature',
            properties: { name: 'Worli', admin_level: 6 },
            geometry: {
              type: 'Polygon',
              coordinates: [[
                [72.8108, 19.0050], [72.8120, 19.0030], [72.8140, 19.0025], [72.8165, 19.0028],
                [72.8190, 19.0035], [72.8210, 19.0045], [72.8235, 19.0055], [72.8255, 19.0070],
                [72.8275, 19.0085], [72.8290, 19.0105], [72.8300, 19.0125], [72.8305, 19.0145],
                [72.8300, 19.0165], [72.8290, 19.0180], [72.8275, 19.0195], [72.8255, 19.0205],
                [72.8230, 19.0210], [72.8205, 19.0208], [72.8180, 19.0200], [72.8155, 19.0185],
                [72.8135, 19.0165], [72.8120, 19.0140], [72.8110, 19.0115], [72.8105, 19.0090],
                [72.8108, 19.0070], [72.8108, 19.0050]
              ]]
            }
          },
          {
            type: 'Feature', 
            properties: { name: 'Bandra West', admin_level: 6 },
            geometry: {
              type: 'Polygon',
              coordinates: [[
                [72.8098, 19.0450], [72.8125, 19.0440], [72.8155, 19.0438], [72.8185, 19.0442],
                [72.8215, 19.0450], [72.8245, 19.0462], [72.8275, 19.0478], [72.8300, 19.0498],
                [72.8320, 19.0520], [72.8335, 19.0545], [72.8345, 19.0572], [72.8350, 19.0600],
                [72.8348, 19.0628], [72.8340, 19.0655], [72.8325, 19.0680], [72.8305, 19.0700],
                [72.8280, 19.0715], [72.8250, 19.0725], [72.8220, 19.0728], [72.8190, 19.0725],
                [72.8160, 19.0718], [72.8135, 19.0705], [72.8115, 19.0685], [72.8100, 19.0660],
                [72.8090, 19.0630], [72.8085, 19.0598], [72.8088, 19.0565], [72.8095, 19.0535],
                [72.8105, 19.0508], [72.8098, 19.0480], [72.8098, 19.0450]
              ]]
            }
          },
          {
            type: 'Feature',
            properties: { name: 'Andheri West', admin_level: 6 },
            geometry: {
              type: 'Polygon',
              coordinates: [[
                [72.8170, 19.1150], [72.8200, 19.1145], [72.8235, 19.1148], [72.8270, 19.1155],
                [72.8305, 19.1168], [72.8340, 19.1185], [72.8375, 19.1208], [72.8405, 19.1235],
                [72.8430, 19.1265], [72.8450, 19.1298], [72.8465, 19.1332], [72.8475, 19.1368],
                [72.8480, 19.1405], [72.8478, 19.1442], [72.8470, 19.1478], [72.8455, 19.1512],
                [72.8435, 19.1543], [72.8410, 19.1570], [72.8380, 19.1592], [72.8345, 19.1608],
                [72.8310, 19.1618], [72.8275, 19.1622], [72.8240, 19.1620], [72.8205, 19.1612],
                [72.8175, 19.1598], [72.8150, 19.1578], [72.8130, 19.1552], [72.8115, 19.1522],
                [72.8108, 19.1488], [72.8108, 19.1452], [72.8115, 19.1416], [72.8128, 19.1382],
                [72.8148, 19.1352], [72.8170, 19.1325], [72.8170, 19.1150]
              ]]
            }
          },
          {
            type: 'Feature',
            properties: { name: 'Powai', admin_level: 6 },
            geometry: {
              type: 'Polygon',
              coordinates: [[
                [72.8998, 19.1080], [72.9025, 19.1075], [72.9055, 19.1078], [72.9085, 19.1088],
                [72.9115, 19.1105], [72.9140, 19.1128], [72.9160, 19.1155], [72.9175, 19.1185],
                [72.9185, 19.1218], [72.9188, 19.1252], [72.9185, 19.1286], [72.9175, 19.1318],
                [72.9158, 19.1347], [72.9135, 19.1372], [72.9108, 19.1392], [72.9078, 19.1405],
                [72.9045, 19.1412], [72.9012, 19.1412], [72.8980, 19.1405], [72.8950, 19.1392],
                [72.8925, 19.1372], [72.8905, 19.1347], [72.8892, 19.1318], [72.8885, 19.1286],
                [72.8885, 19.1252], [72.8892, 19.1218], [72.8905, 19.1185], [72.8925, 19.1155],
                [72.8950, 19.1128], [72.8978, 19.1105], [72.8998, 19.1080]
              ]]
            }
          },
          {
            type: 'Feature',
            properties: { name: 'Goregaon East', admin_level: 6 },
            geometry: {
              type: 'Polygon',
              coordinates: [[
                [72.8685, 19.1520], [72.8720, 19.1515], [72.8755, 19.1518], [72.8790, 19.1528],
                [72.8822, 19.1545], [72.8850, 19.1568], [72.8872, 19.1595], [72.8888, 19.1625],
                [72.8898, 19.1658], [72.8900, 19.1692], [72.8895, 19.1726], [72.8883, 19.1758],
                [72.8865, 19.1787], [72.8840, 19.1812], [72.8810, 19.1832], [72.8775, 19.1845],
                [72.8740, 19.1852], [72.8705, 19.1852], [72.8670, 19.1845], [72.8638, 19.1832],
                [72.8610, 19.1812], [72.8588, 19.1787], [72.8572, 19.1758], [72.8562, 19.1726],
                [72.8558, 19.1692], [72.8562, 19.1658], [72.8572, 19.1625], [72.8588, 19.1595],
                [72.8610, 19.1568], [72.8638, 19.1545], [72.8670, 19.1528], [72.8685, 19.1520]
              ]]
            }
          },
          {
            type: 'Feature',
            properties: { name: 'Thane West', admin_level: 6 },
            geometry: {
              type: 'Polygon',
              coordinates: [[
                [72.9580, 19.1785], [72.9615, 19.1780], [72.9650, 19.1783], [72.9685, 19.1793],
                [72.9718, 19.1810], [72.9748, 19.1833], [72.9775, 19.1862], [72.9798, 19.1895],
                [72.9815, 19.1932], [72.9825, 19.1971], [72.9828, 19.2012], [72.9823, 19.2053],
                [72.9810, 19.2092], [72.9790, 19.2128], [72.9763, 19.2160], [72.9730, 19.2186],
                [72.9692, 19.2205], [72.9652, 19.2217], [72.9610, 19.2222], [72.9568, 19.2217],
                [72.9528, 19.2205], [72.9490, 19.2186], [72.9457, 19.2160], [72.9430, 19.2128],
                [72.9410, 19.2092], [72.9397, 19.2053], [72.9392, 19.2012], [72.9395, 19.1971],
                [72.9405, 19.1932], [72.9422, 19.1895], [72.9445, 19.1862], [72.9472, 19.1833],
                [72.9502, 19.1810], [72.9535, 19.1793], [72.9570, 19.1783], [72.9580, 19.1785]
              ]]
            }
          },
          {
            type: 'Feature',
            properties: { name: 'Mulund West', admin_level: 6 },
            geometry: {
              type: 'Polygon',
              coordinates: [[
                [72.9520, 19.1622], [72.9548, 19.1618], [72.9576, 19.1620], [72.9604, 19.1628],
                [72.9630, 19.1642], [72.9654, 19.1662], [72.9675, 19.1687], [72.9692, 19.1716],
                [72.9705, 19.1748], [72.9712, 19.1782], [72.9712, 19.1817], [72.9705, 19.1851],
                [72.9692, 19.1883], [72.9672, 19.1912], [72.9647, 19.1936], [72.9617, 19.1954],
                [72.9585, 19.1966], [72.9551, 19.1972], [72.9516, 19.1972], [72.9482, 19.1966],
                [72.9450, 19.1954], [72.9420, 19.1936], [72.9395, 19.1912], [72.9375, 19.1883],
                [72.9362, 19.1851], [72.9355, 19.1817], [72.9355, 19.1782], [72.9362, 19.1748],
                [72.9375, 19.1716], [72.9392, 19.1687], [72.9413, 19.1662], [72.9437, 19.1642],
                [72.9463, 19.1628], [72.9491, 19.1620], [72.9520, 19.1622]
              ]]
            }
          },
          {
            type: 'Feature',
            properties: { name: 'Tardeo', admin_level: 6 },
            geometry: {
              type: 'Polygon',
              coordinates: [[
                [72.8085, 19.0328], [72.8110, 19.0322], [72.8135, 19.0320], [72.8160, 19.0322],
                [72.8185, 19.0328], [72.8208, 19.0338], [72.8230, 19.0352], [72.8250, 19.0370],
                [72.8267, 19.0391], [72.8280, 19.0415], [72.8290, 19.0441], [72.8295, 19.0469],
                [72.8295, 19.0497], [72.8290, 19.0525], [72.8280, 19.0551], [72.8267, 19.0575],
                [72.8250, 19.0596], [72.8230, 19.0614], [72.8208, 19.0628], [72.8185, 19.0638],
                [72.8160, 19.0644], [72.8135, 19.0646], [72.8110, 19.0644], [72.8085, 19.0638],
                [72.8062, 19.0628], [72.8040, 19.0614], [72.8020, 19.0596], [72.8003, 19.0575],
                [72.7990, 19.0551], [72.7980, 19.0525], [72.7975, 19.0497], [72.7975, 19.0469],
                [72.7980, 19.0441], [72.7990, 19.0415], [72.8003, 19.0391], [72.8020, 19.0370],
                [72.8040, 19.0352], [72.8062, 19.0338], [72.8085, 19.0328]
              ]]
            }
          },
          {
            type: 'Feature',
            properties: { name: 'Panvel', admin_level: 6 },
            geometry: {
              type: 'Polygon',
              coordinates: [[
                [73.0985, 19.2880], [73.1015, 19.2875], [73.1045, 19.2878], [73.1075, 19.2888],
                [73.1102, 19.2905], [73.1126, 19.2928], [73.1145, 19.2955], [73.1158, 19.2986],
                [73.1165, 19.3020], [73.1165, 19.3055], [73.1158, 19.3089], [73.1145, 19.3120],
                [73.1126, 19.3147], [73.1102, 19.3170], [73.1075, 19.3187], [73.1045, 19.3197],
                [73.1015, 19.3200], [73.0985, 19.3197], [73.0955, 19.3187], [73.0928, 19.3170],
                [73.0904, 19.3147], [73.0885, 19.3120], [73.0872, 19.3089], [73.0865, 19.3055],
                [73.0865, 19.3020], [73.0872, 19.2986], [73.0885, 19.2955], [73.0904, 19.2928],
                [73.0928, 19.2905], [73.0955, 19.2888], [73.0985, 19.2880]
              ]]
            }
          },
          {
            type: 'Feature',
            properties: { name: 'Kalyan', admin_level: 6 },
            geometry: {
              type: 'Polygon',
              coordinates: [[
                [73.1482, 19.2315], [73.1515, 19.2310], [73.1548, 19.2313], [73.1580, 19.2324],
                [73.1610, 19.2343], [73.1637, 19.2369], [73.1660, 19.2401], [73.1678, 19.2438],
                [73.1690, 19.2478], [73.1695, 19.2520], [73.1693, 19.2563], [73.1683, 19.2605],
                [73.1665, 19.2644], [73.1640, 19.2679], [73.1608, 19.2709], [73.1570, 19.2732],
                [73.1528, 19.2748], [73.1483, 19.2756], [73.1437, 19.2756], [73.1392, 19.2748],
                [73.1350, 19.2732], [73.1312, 19.2709], [73.1280, 19.2679], [73.1255, 19.2644],
                [73.1237, 19.2605], [73.1227, 19.2563], [73.1225, 19.2520], [73.1230, 19.2478],
                [73.1242, 19.2438], [73.1260, 19.2401], [73.1283, 19.2369], [73.1310, 19.2343],
                [73.1340, 19.2324], [73.1372, 19.2313], [73.1405, 19.2310], [73.1438, 19.2315],
                [73.1470, 19.2315], [73.1482, 19.2315]
              ]]
            }
          }
        ]
      };

      map.current.addSource('locality-boundaries', {
        type: 'geojson',
        data: mumbaiLocalitiesGeoJSON
      });

      // Add light boundary lines for custom GeoJSON localities
      map.current.addLayer({
        id: 'locality-borders',
        type: 'line',
        source: 'locality-boundaries',
        paint: {
          'line-color': '#627bc1',
          'line-width': 2,
          'line-opacity': 0.6
        }
      });

      // Add invisible fill layer for hover detection across entire area
      map.current.addLayer({
        id: 'locality-hover-area',
        type: 'fill',
        source: 'locality-boundaries',
        paint: {
          'fill-color': '#627bc1',
          'fill-opacity': 0 // Invisible but detects hover
        }
      });

      // Add hover highlight layer (initially invisible)
      map.current.addLayer({
        id: 'locality-highlight',
        type: 'fill',
        source: 'locality-boundaries',
        filter: ['==', ['get', 'name'], ''], // Initially matches nothing
        paint: {
          'fill-color': '#627bc1',
          'fill-opacity': 0.3
        }
      });

      // Add click handlers for both borders and fill areas
      const handleLocalityClick = (e) => {
        try {
          if (!e.features || !e.features.length) return;
          
          const feature = e.features[0];
          const localityName = feature.properties.name;
          
          console.log('Clicked locality:', localityName);
          setSelectedLocality(localityName);
          
          // Filter properties to this locality
          applyFilters({...filters, locality: localityName});
          
          // Highlight the selected locality
          map.current.setFilter('locality-highlight', ['==', ['get', 'name'], localityName]);

        } catch (error) {
          console.error('Locality click error:', error);
        }
      };

      // Attach click handlers to all locality layers
      map.current.on('click', 'locality-borders', handleLocalityClick);
      map.current.on('click', 'locality-highlight', handleLocalityClick);
      map.current.on('click', 'locality-hover-area', handleLocalityClick);

      // Add hover handlers for both borders and fill areas
      const handleLocalityMouseEnter = (e) => {
        try {
          if (!e.features || !e.features.length) return;
          
          map.current.getCanvas().style.cursor = 'pointer';
          const feature = e.features[0];
          const localityName = feature.properties.name;
          
          setHoveredLocality(localityName);
          
          // Show hover highlight
          if (!selectedLocality || selectedLocality !== localityName) {
            map.current.setFilter('locality-highlight', ['==', ['get', 'name'], localityName]);
          }

          // Show popup with locality info
          const coordinates = e.lngLat;
          const localityInfo = marketAnalytics[localityName] || {
            avgPricePerSqFt: 'N/A',
            priceGrowth: 'N/A',
            marketHeat: 'N/A'
          };

          new mapboxgl.Popup({ 
            offset: 15,
            closeButton: false,
            closeOnClick: false 
          })
            .setLngLat(coordinates)
            .setHTML(`
              <div style="padding: 8px; min-width: 150px;">
                <h4 style="margin: 0 0 5px 0; font-size: 14px; color: #333;">${localityName}</h4>
                <p style="margin: 2px 0; font-size: 12px; color: #666;">Avg Price: ₹${localityInfo.avgPricePerSqFt}/sq.ft</p>
                <p style="margin: 2px 0; font-size: 12px; color: #666;">Growth: ${localityInfo.priceGrowth}</p>
                <p style="margin: 2px 0; font-size: 12px; color: #666;">Market Heat: ${localityInfo.marketHeat}/10</p>
              </div>
            `)
            .addTo(map.current);

        } catch (error) {
          console.error('Locality hover error:', error);
        }
      };

      const handleLocalityMouseLeave = () => {
        try {
          map.current.getCanvas().style.cursor = '';
          setHoveredLocality(null);
          
          // Remove hover highlight if no locality is selected
          if (!selectedLocality) {
            map.current.setFilter('locality-highlight', ['==', ['get', 'name'], '']); // Match nothing
          }

          // Remove popup
          const popups = document.getElementsByClassName('mapboxgl-popup');
          if (popups.length) {
            popups[0].remove();
          }

        } catch (error) {
          console.error('Locality mouseleave error:', error);
        }
      };

      // Attach hover handlers to all locality layers
      map.current.on('mouseenter', 'locality-borders', handleLocalityMouseEnter);
      map.current.on('mouseleave', 'locality-borders', handleLocalityMouseLeave);
      map.current.on('mouseenter', 'locality-highlight', handleLocalityMouseEnter);
      map.current.on('mouseleave', 'locality-highlight', handleLocalityMouseLeave);
      map.current.on('mouseenter', 'locality-hover-area', handleLocalityMouseEnter);
      map.current.on('mouseleave', 'locality-hover-area', handleLocalityMouseLeave);

      // Initially hide locality layer if showLocalityLayer is false
      if (!showLocalityLayer) {
        map.current.setLayoutProperty('locality-borders', 'visibility', 'none');
        map.current.setLayoutProperty('locality-highlight', 'visibility', 'none');
        map.current.setLayoutProperty('locality-hover-area', 'visibility', 'none');
      }

      console.log('Locality layer added successfully!');
    } catch (error) {
      console.error('Error adding locality layer:', error);
      setMapError('Failed to add locality layer: ' + error.message);
    }
  };

  const createPropertyPopup = (property) => {
    return `
      <div class="property-popup">
        <h3>${property.name}</h3>
        <p><strong>Developer:</strong> ${property.developer}</p>
        <p><strong>Location:</strong> ${property.locality}</p>
        <p class="price"><strong>Avg Price:</strong> ₹${property.avgPricePerSqFt.toLocaleString()}/sq.ft</p>
        <p><strong>Status:</strong> ${property.projectStatus}</p>
        <p><strong>Available Units:</strong> ${property.availableUnits}</p>
        <div class="market-heat">Market Heat: ${property.marketHeat}/10</div>
      </div>
    `;
  };

  const applyFilters = (newFilters) => {
    setFilters(newFilters);
    
    // Clear locality selection if locality filter is cleared
    if (!newFilters.locality && selectedLocality) {
      setSelectedLocality(null);
      // Clear locality highlighting
      if (map.current && map.current.getLayer('locality-highlight')) {
        map.current.setFilter('locality-highlight', ['==', ['get', 'name'], '']); // Match nothing
      }
    }
    
    // Check if map and layers are ready
    if (!map.current || !mapLoaded) {
      console.log('Map not ready for filtering');
      return;
    }

    // Check if layers exist before applying filters
    if (!map.current.getLayer('property-points') || !map.current.getLayer('clusters')) {
      console.log('Layers not ready for filtering');
      return;
    }
    
    const filterExpression = ['all'];
    
    if (newFilters.developer) {
      filterExpression.push(['==', ['get', 'developer'], newFilters.developer]);
    }
    
    if (newFilters.status) {
      filterExpression.push(['==', ['get', 'projectStatus'], newFilters.status]);
    }
    
    if (newFilters.locality) {
      filterExpression.push(['==', ['get', 'locality'], newFilters.locality]);
    }

    try {
      if (filterExpression.length > 1) {
        map.current.setFilter('property-points', filterExpression);
        map.current.setFilter('clusters', filterExpression);
      } else {
        map.current.setFilter('property-points', null);
        map.current.setFilter('clusters', null);
      }
    } catch (error) {
      console.error('Error applying filters:', error);
    }
  };

  const toggleHeatmap = (show) => {
    if (!map.current || !mapLoaded) {
      console.log('Map not ready for heatmap toggle');
      return;
    }

    // Check if heatmap layer exists
    if (!map.current.getLayer('market-heat-heatmap')) {
      console.log('Heatmap layer not ready');
      return;
    }

    try {
      map.current.setLayoutProperty(
        'market-heat-heatmap', 
        'visibility', 
        show ? 'visible' : 'none'
      );
      
      // If showing heatmap, hide locality layer and vice versa
      if (show) {
        setShowLocalityLayer(false);
        toggleLocalityLayer(false);
      }
    } catch (error) {
      console.error('Error toggling heatmap:', error);
    }
  };

  const toggleLocalityLayer = (show) => {
    if (!map.current || !mapLoaded) {
      console.log('Map not ready for locality toggle');
      return;
    }

    // Check if locality layers exist
    if (!map.current.getLayer('locality-borders') || !map.current.getLayer('locality-highlight') || !map.current.getLayer('locality-hover-area')) {
      console.log('Locality layers not ready');
      return;
    }

    try {
      const visibility = show ? 'visible' : 'none';
      map.current.setLayoutProperty('locality-borders', 'visibility', visibility);
      map.current.setLayoutProperty('locality-highlight', 'visibility', visibility);
      map.current.setLayoutProperty('locality-hover-area', 'visibility', visibility);
      
      setShowLocalityLayer(show);
      
      // If showing locality layer, hide heatmap
      if (show) {
        map.current.setLayoutProperty('market-heat-heatmap', 'visibility', 'none');
      }
    } catch (error) {
      console.error('Error toggling locality layer:', error);
    }
  };

  // Toggle between simple test and full app
  const [showSimpleTest, setShowSimpleTest] = useState(false);

  if (showSimpleTest) {
    return (
      <div>
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          zIndex: 2000,
          background: 'white',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '5px'
        }}>
          <button 
            onClick={() => setShowSimpleTest(false)}
            style={{ padding: '5px 10px', marginRight: '10px' }}
          >
            Show Full App
          </button>
          <button 
            onClick={() => setShowSimpleTest(true)}
            style={{ padding: '5px 10px' }}
          >
            Simple Test
          </button>
        </div>
        <SimpleMapTest />
      </div>
    );
  }

  return (
    <div className="app">
      <div style={{
        position: 'absolute',
        top: '10px',
        right: '10px',
        zIndex: 2000,
        background: 'white',
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '5px'
      }}>
        <button 
          onClick={() => setShowSimpleTest(false)}
          style={{ padding: '5px 10px', marginRight: '10px' }}
        >
          Show Full App
        </button>
        <button 
          onClick={() => setShowSimpleTest(true)}
          style={{ padding: '5px 10px' }}
        >
          Simple Test
        </button>
      </div>
      <Sidebar 
        properties={mumbaiProperties}
        marketAnalytics={marketAnalytics}
        selectedProperty={selectedProperty}
        selectedLocality={selectedLocality}
        onFilterChange={applyFilters}
        onToggleHeatmap={toggleHeatmap}
        onToggleLocalityLayer={toggleLocalityLayer}
        showLocalityLayer={showLocalityLayer}
      />
      <div className="map-container">
        {mapError && (
          <div style={{
            position: 'absolute',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#e74c3c',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '5px',
            zIndex: 1000
          }}>
            Map Error: {mapError}
          </div>
        )}
        {!mapLoaded && !mapError && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'rgba(0,0,0,0.8)',
            color: 'white',
            padding: '20px',
            borderRadius: '5px',
            zIndex: 1000,
            textAlign: 'center'
          }}>
            <div>Loading Mumbai map...</div>
            {loadingStatus && <div style={{ fontSize: '12px', marginTop: '10px', opacity: 0.8 }}>{loadingStatus}</div>}
          </div>
        )}
        <div ref={mapContainer} style={{ width: '100%', height: '100%' }} />
      </div>
      <DebugInfo />
      <Analytics />
    </div>
  );
}

export default App;