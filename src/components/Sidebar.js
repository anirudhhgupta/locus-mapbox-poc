import React, { useState } from 'react';

const Sidebar = ({ 
  properties, 
  marketAnalytics, 
  selectedProperty, 
  selectedLocality,
  onFilterChange, 
  onToggleHeatmap,
  onToggleLocalityLayer,
  showLocalityLayer
}) => {
  const [filters, setFilters] = useState({
    developer: '',
    status: '',
    priceRange: '',
    configuration: '',
    locality: ''
  });
  const [showHeatmap, setShowHeatmap] = useState(false);

  const developers = [...new Set(properties.map(p => p.developer))];
  const statuses = [...new Set(properties.map(p => p.projectStatus))];

  const handleFilterChange = (field, value) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleHeatmapToggle = () => {
    const newShowHeatmap = !showHeatmap;
    setShowHeatmap(newShowHeatmap);
    onToggleHeatmap(newShowHeatmap);
  };

  const handleLocalityToggle = () => {
    const newShowLocality = !showLocalityLayer;
    onToggleLocalityLayer(newShowLocality);
  };

  const getMarketStats = () => {
    const totalProperties = properties.length;
    const avgMarketHeat = (properties.reduce((sum, p) => sum + p.marketHeat, 0) / totalProperties).toFixed(1);
    const totalUnits = properties.reduce((sum, p) => sum + p.totalUnits, 0);
    const avgPrice = Math.round(properties.reduce((sum, p) => sum + p.avgPricePerSqFt, 0) / totalProperties);
    
    return { totalProperties, avgMarketHeat, totalUnits, avgPrice };
  };

  const stats = getMarketStats();

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1>Project Locus</h1>
        <p>Real Estate Intelligence Platform</p>
      </div>
      
      <div className="sidebar-content">
        {/* Market Overview */}
        <div className="stats-section">
          <h4>Mumbai Market Overview</h4>
          <div className="stat-item">
            <span className="stat-label">Total Properties</span>
            <span className="stat-value">{stats.totalProperties}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Avg Market Heat</span>
            <span className="stat-value">{stats.avgMarketHeat}/10</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Total Units</span>
            <span className="stat-value">{stats.totalUnits.toLocaleString()}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Avg Price/sq.ft</span>
            <span className="stat-value">₹{stats.avgPrice.toLocaleString()}</span>
          </div>
        </div>

        {/* Filters Section */}
        <div className="filters-section">
          <h3>Filters</h3>
          
          <div className="filter-group">
            <label>Developer</label>
            <select 
              className="filter-select"
              value={filters.developer}
              onChange={(e) => handleFilterChange('developer', e.target.value)}
            >
              <option value="">All Developers</option>
              {developers.map(dev => (
                <option key={dev} value={dev}>{dev}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Project Status</label>
            <select 
              className="filter-select"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">All Status</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Price Range</label>
            <select 
              className="filter-select"
              value={filters.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
            >
              <option value="">All Prices</option>
              <option value="0-10000">Under ₹10,000/sq.ft</option>
              <option value="10000-20000">₹10,000 - ₹20,000/sq.ft</option>
              <option value="20000-40000">₹20,000 - ₹40,000/sq.ft</option>
              <option value="40000+">Above ₹40,000/sq.ft</option>
            </select>
          </div>
        </div>

        {/* Map Controls */}
        <div className="filters-section">
          <h3>Map Layers</h3>
          <div className="filter-group">
            <label>
              <input 
                type="checkbox" 
                checked={showLocalityLayer}
                onChange={handleLocalityToggle}
                style={{ marginRight: '8px' }}
              />
              Show Locality Boundaries
            </label>
          </div>
          <div className="filter-group">
            <label>
              <input 
                type="checkbox" 
                checked={showHeatmap}
                onChange={handleHeatmapToggle}
                style={{ marginRight: '8px' }}
              />
              Show Market Heat Map
            </label>
          </div>
        </div>

        {/* Selected Locality Details */}
        {selectedLocality && marketAnalytics[selectedLocality] && (
          <div className="stats-section">
            <h4>Selected Locality</h4>
            <div style={{ marginBottom: '12px' }}>
              <strong>{selectedLocality}</strong>
              <br />
              <small>Locality Analytics</small>
            </div>
            <div className="stat-item">
              <span className="stat-label">Avg Price/sq.ft</span>
              <span className="stat-value">₹{marketAnalytics[selectedLocality].avgPricePerSqFt}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Price Growth</span>
              <span className="stat-value">{marketAnalytics[selectedLocality].priceGrowth}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Market Heat</span>
              <span className="stat-value">{marketAnalytics[selectedLocality].marketHeat}/10</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Active Projects</span>
              <span className="stat-value">{marketAnalytics[selectedLocality].activeProjects}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Absorption Rate</span>
              <span className="stat-value">{marketAnalytics[selectedLocality].absorption}</span>
            </div>
          </div>
        )}

        {/* Selected Property Details */}
        {selectedProperty && (
          <div className="stats-section">
            <h4>Selected Property</h4>
            <div style={{ marginBottom: '12px' }}>
              <strong>{selectedProperty.name}</strong>
              <br />
              <small>{selectedProperty.locality}</small>
            </div>
            <div className="stat-item">
              <span className="stat-label">Market Heat</span>
              <span className="stat-value">{selectedProperty.marketHeat}/10</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Project Velocity</span>
              <span className="stat-value">{selectedProperty.projectVelocity}/10</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Recent Transactions</span>
              <span className="stat-value">{selectedProperty.recentTransactions}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Avg Selling Time</span>
              <span className="stat-value">{selectedProperty.avgSellingTime} days</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Developer Rating</span>
              <span className="stat-value">{selectedProperty.developerRating}/5</span>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="legend">
          <h4>Market Heat Legend</h4>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#3498db' }}></div>
            <span className="legend-label">Cool (0-5)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#f39c12' }}></div>
            <span className="legend-label">Moderate (5-7)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#e67e22' }}></div>
            <span className="legend-label">Hot (7-8.5)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#e74c3c' }}></div>
            <span className="legend-label">Very Hot (8.5+)</span>
          </div>
        </div>

        {/* Top Localities */}
        <div className="stats-section">
          <h4>Top Performing Localities</h4>
          {Object.entries(marketAnalytics)
            .sort(([,a], [,b]) => b.marketHeat - a.marketHeat)
            .slice(0, 3)
            .map(([locality, data]) => (
              <div key={locality} className="stat-item">
                <span className="stat-label">{locality}</span>
                <span className="stat-value">{data.marketHeat}/10</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;