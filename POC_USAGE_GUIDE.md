# Project Locus POC - Usage Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- MapBox account (free at [mapbox.com](https://www.mapbox.com))
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Setup (5 minutes)
```bash
# 1. Navigate to project
cd locus-mapbox-poc

# 2. Install dependencies  
npm install

# 3. Get your MapBox token
# - Sign up at mapbox.com
# - Go to Account > Access Tokens
# - Copy your "Default Public Token"

# 4. Configure environment
cp .env.example .env.local
# Edit .env.local and add: REACT_APP_MAPBOX_TOKEN=your_token_here

# 5. Start the POC
npm start

# 6. Open http://localhost:3000
```

---

## 🗺️ Interface Overview

### Main Layout
The POC features a **two-panel layout**:
- **Left Panel**: Analytics sidebar with controls and data
- **Right Panel**: Interactive MapBox map of Mumbai

### Key Visual Elements
- **Property Markers**: Color-coded circles representing real estate projects
- **Clustering**: Multiple properties grouped into numbered clusters
- **Locality Boundaries**: Light blue boundary lines showing precise Mumbai neighborhood polygons
- **Heatmap**: Optional overlay showing market demand intensity
- **Search Bar**: MapBox geocoding for Mumbai localities
- **Navigation Controls**: Zoom, rotate, and fullscreen options

---

## 🎯 Core Features Walkthrough

### 1. Map Navigation

#### **Basic Controls**
- **Pan**: Click and drag to move around Mumbai
- **Zoom**: Use mouse wheel or +/- buttons
- **Rotate**: Right-click and drag (or Ctrl+drag)
- **3D Tilt**: Shift+drag up/down for 3D perspective
- **Fullscreen**: Click fullscreen button (top-right)

#### **Search Functionality**
- **Location Search**: Type "Bandra" or "Powai" in search box
- **Auto-complete**: Get suggestions as you type
- **Jump to Location**: Map automatically flies to searched area
- **Mumbai Focus**: Search restricted to Mumbai region

### 2. Property Exploration

#### **Property Markers**
- **Color Coding**: 
  - 🔵 Blue: Cool market (0-5 heat score)
  - 🟡 Yellow: Moderate market (5-7 heat score)  
  - 🟠 Orange: Hot market (7-8.5 heat score)
  - 🔴 Red: Very hot market (8.5+ heat score)

#### **Clustering Behavior**
- **Zoom Out**: Properties cluster into numbered groups
- **Click Cluster**: Automatically zoom to expand cluster
- **Zoom In**: Individual properties become visible
- **Dynamic**: Clustering adjusts based on zoom level

#### **Property Details**
- **Click Property**: Opens detailed popup with:
  - Project name and developer
  - Location and locality
  - Average price per sq.ft
  - Project status (Ready/Under Construction)
  - Available units count
  - Market heat score
- **Close Popup**: Click X or click elsewhere on map

### 3. Locality Boundaries & Geographic Intelligence

#### **Interactive Locality Boundaries**
- **Toggle On/Off**: Check "Show Locality Boundaries" in sidebar
- **Visual Elements**: Light blue boundary lines showing precise Mumbai neighborhood polygons
- **Geographic Precision**: Ultra-accurate boundaries with 20+ coordinate points per locality
- **Covered Areas**: 10 major Mumbai localities including Worli, Bandra West, Andheri West, Powai, etc.

#### **Locality Interaction**
- **Hover Effects**: Semi-transparent blue highlighting when hovering over any part of a locality
- **Full Area Detection**: Hover works throughout the entire locality area, not just boundary lines
- **Click to Filter**: Click any locality to filter properties to that specific area
- **Locality Analytics**: Selected locality displays detailed market statistics in sidebar
- **Visual Feedback**: Selected localities remain highlighted with darker blue fill

#### **Locality Market Data**
When you select a locality, the sidebar shows:
- **Average Price per sq.ft**: Current market rates for the area
- **Price Growth**: Year-over-year price appreciation percentage
- **Market Heat Score**: Demand indicator on 0-10 scale
- **Active Projects**: Number of currently selling properties
- **Absorption Rate**: Percentage of units sold in the locality

### 4. Market Analysis Tools

#### **Market Heat Heatmap**
- **Toggle On/Off**: Check "Show Market Heat Map" in sidebar
- **Visual Representation**: Red areas = high demand, Blue areas = low demand
- **Zoom Sensitivity**: Heatmap intensity changes with zoom level
- **Data Source**: Based on search volume, inquiries, and transaction velocity
- **Layer Management**: Automatically hides locality boundaries when heatmap is enabled

#### **Property Filtering**
- **Developer Filter**: Select specific developer (Lodha, Oberoi, etc.)
- **Status Filter**: Filter by "Ready to Move" or "Under Construction"
- **Price Range Filter**: Filter by price brackets
- **Locality Filter**: Click locality boundaries to filter by geographic area
- **Real-time Updates**: Map updates immediately when filters change
- **Clear Filters**: Select "All" to reset any filter

### 5. Analytics Dashboard

#### **Market Overview Panel**
- **Total Properties**: Count of properties in current view
- **Average Market Heat**: Overall demand score for Mumbai
- **Total Units**: Sum of all residential units
- **Average Price**: Mean price per square foot across all properties

#### **Selected Property Analysis**
When you click a property, the sidebar shows:
- **Market Heat Score**: 0-10 scale demand indicator
- **Project Velocity**: Sales performance rating
- **Recent Transactions**: Number of sales in last 6 months
- **Average Selling Time**: Days from listing to sale
- **Developer Rating**: 1-5 star developer performance

#### **Top Performing Localities**
- **Ranked List**: Localities sorted by market heat
- **Performance Metrics**: Heat score for each area
- **Dynamic**: Updates based on current map view

---

## 📊 Understanding the Data

### Property Information
Each property includes:

#### **Basic Details**
- **Name**: Project name (e.g., "Lodha Park")
- **Developer**: Builder company name
- **Location**: Specific locality and address
- **RERA ID**: Government registration number

#### **Market Intelligence**
- **Market Heat**: Proprietary demand index (0-10)
- **Project Velocity**: Sales performance score (0-10)  
- **Demand Score**: Search and inquiry activity (0-10)
- **Price Appreciation**: 1, 3, and 5-year growth rates

#### **Transaction Data**
- **Average Price**: Price per square foot
- **Recent Transactions**: Sales count (last 6 months)
- **Average Selling Time**: Days to complete sale
- **Unit Configurations**: Available apartment types

#### **Developer Intelligence**  
- **Developer Rating**: Performance score (1-5 stars)
- **Completion History**: On-time delivery percentage
- **Track Record**: Historical project performance

### Market Analytics
Locality-level insights include:
- **Average Price**: Mean price per sq.ft in area
- **Price Growth**: Year-over-year appreciation
- **Total Projects**: Number of developments
- **Active Projects**: Currently selling properties
- **Absorption Rate**: Percentage of units sold
- **Market Heat**: Overall demand indicator

---

## 🎨 Visual Legend

### Property Marker Colors
- 🔵 **Blue (0-5)**: Cool Market - Lower demand, stable pricing
- 🟡 **Yellow (5-7)**: Moderate Market - Steady demand, normal growth
- 🟠 **Orange (7-8.5)**: Hot Market - High demand, strong appreciation
- 🔴 **Red (8.5+)**: Very Hot Market - Extreme demand, rapid price growth

### Map Layers
- **Base Map**: 3D buildings and streets (MapBox Standard style)
- **Property Layer**: Colored markers with clustering
- **Locality Boundaries**: Precise neighborhood polygons with interactive highlighting
- **Heatmap Layer**: Market demand intensity (optional, mutually exclusive with localities)
- **Search Layer**: Location search results and boundaries

---

## 💡 Pro Tips for Exploration

### Map Controls
The sidebar includes map layer toggles:

#### **Locality Boundaries Toggle**
- **Purpose**: Shows/hides precise Mumbai neighborhood boundary lines
- **Visual**: Light blue boundary lines with hover highlighting
- **Interaction**: Click localities to filter properties to that area
- **Analytics**: Displays locality-specific market data when selected

#### **Market Heat Map Toggle**
- **Purpose**: Shows/hides demand intensity heatmap overlay
- **Mutual Exclusion**: Automatically disables locality boundaries when enabled
- **Data**: Based on search volume, inquiries, and transaction activity

### Discovery Techniques
1. **Start Zoomed Out**: See overall Mumbai market distribution
2. **Enable Locality Boundaries**: Toggle on to see precise neighborhood divisions
3. **Use Clustering**: Click clusters to dive into specific areas
4. **Explore Localities**: Hover over boundaries to see area highlighting
5. **Click to Filter**: Click locality boundaries to filter properties to that area
6. **Toggle Heatmap**: Overlay to identify demand hotspots (disables locality view)
7. **Compare Areas**: Use filters and locality analytics to compare different neighborhoods
8. **Check Details**: Click properties for comprehensive information

### Analysis Workflows
1. **Locality Research**: 
   - Enable locality boundaries to see neighborhood divisions
   - Click different localities to compare market statistics
   - Analyze price growth and absorption rates across areas
   - Use locality analytics in sidebar for detailed metrics

2. **Market Research**: 
   - Toggle between locality boundaries and heatmap views
   - Filter by price range for target segments
   - Compare demand patterns across neighborhoods
   - Identify high-growth localities with favorable metrics

3. **Developer Analysis**:
   - Filter by specific developer to see portfolio distribution
   - Check completion history and ratings across localities
   - Compare project velocity in different neighborhoods
   - Analyze developer presence in high-demand areas

4. **Investment Analysis**:
   - Look for localities with high market heat + reasonable prices
   - Check price appreciation trends by clicking locality boundaries
   - Analyze recent transaction activity and absorption rates
   - Compare locality analytics for investment opportunities

### Performance Optimization
- **Smooth Navigation**: Use mouse wheel for zooming
- **Fast Loading**: Properties load dynamically as you zoom
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: All filters and toggles update instantly

---

## 🔧 Troubleshooting

### Common Issues

#### **Map Not Loading**
- **Check Token**: Ensure REACT_APP_MAPBOX_TOKEN is set correctly
- **Browser Console**: Look for errors in developer tools
- **Network**: Verify internet connection
- **Token Validity**: Confirm MapBox token is active

#### **Slow Performance**
- **Clear Cache**: Refresh browser (Ctrl+F5)
- **Close Tabs**: Free up browser memory
- **Zoom Level**: Higher zoom = more properties = slower rendering
- **Device**: Older devices may experience slower performance

#### **Missing Properties**
- **Zoom Level**: Zoom in to see individual properties
- **Filters**: Check if filters are hiding properties
- **Location**: Ensure you're viewing Mumbai region
- **Data Loading**: Wait for properties to load after navigation

### Browser Compatibility
- ✅ **Chrome 70+**: Full support, best performance
- ✅ **Firefox 65+**: Full support
- ✅ **Safari 12+**: Full support  
- ✅ **Edge 79+**: Full support
- ❌ **Internet Explorer**: Not supported (use Chrome/Firefox)

---

## 📱 Mobile Usage

### Touch Controls
- **Pan**: Single finger drag
- **Zoom**: Pinch to zoom in/out
- **Rotate**: Two finger rotation
- **Tilt**: Two finger drag up/down
- **Property Select**: Tap on markers

### Mobile Layout
- **Responsive Design**: Sidebar becomes top panel on mobile
- **Touch Optimized**: All controls sized for finger interaction
- **Performance**: Optimized for mobile browsers
- **Offline**: Some map tiles cached for offline viewing

---

## 🎯 Demo Scenarios

### Scenario 1: Market Research
**Goal**: Find high-growth areas in Mumbai
1. Start with heatmap enabled
2. Look for red/orange hotspots
3. Click properties in hot areas
4. Check price appreciation data
5. Compare with nearby cooler areas

### Scenario 2: Developer Analysis  
**Goal**: Evaluate developer performance
1. Filter by specific developer (e.g., "Lodha Group")
2. Examine project distribution across Mumbai
3. Click properties to check completion history
4. Compare project velocity scores
5. Analyze pricing strategy across portfolio

### Scenario 3: Investment Opportunity
**Goal**: Find undervalued properties in growth areas
1. Enable heatmap to see demand
2. Filter by price range (e.g., under ₹20,000/sq.ft)
3. Look for properties in orange/red heat areas
4. Check recent transaction activity
5. Analyze price appreciation trends

### Scenario 4: Locality-Based Analysis
**Goal**: Understand neighborhood market dynamics
1. Enable "Show Locality Boundaries" toggle
2. Hover over different locality boundaries to see area highlighting
3. Click a locality boundary (e.g., Worli) to filter properties
4. Review locality analytics in sidebar:
   - Average price per sq.ft
   - Price growth percentage
   - Market heat score
   - Active projects and absorption rate
5. Compare with adjacent localities by clicking their boundaries
6. Toggle to heatmap view for demand intensity comparison

### Scenario 5: Competitive Analysis
**Goal**: Compare projects in same locality  
1. Search for specific area (e.g., "Powai")
2. Click the locality boundary to filter properties to that area
3. Click different properties to compare:
   - Pricing strategies
   - Market heat scores
   - Developer ratings
   - Project velocity
4. Use locality analytics in sidebar for area overview
5. Compare with neighboring localities using boundary interactions

---

## 📈 Next Steps

### POC Evaluation
After exploring the POC, consider:
1. **User Experience**: How intuitive is the interface?
2. **Data Value**: Are the insights actionable?
3. **Performance**: Is the map responsive and smooth?
4. **Visual Appeal**: Does it match your brand vision?
5. **Feature Completeness**: What additional features are needed?

### Production Planning
For full implementation:
1. **Data Integration**: Connect to Square Yards database
2. **Additional Features**: Implement advanced analytics
3. **Custom Styling**: Match Square Yards branding
4. **Enterprise Features**: Add user management, API access
5. **Mobile App**: Consider native mobile applications

### Feedback Collection
Document your experience:
- **Functionality**: What works well?
- **Improvements**: What needs enhancement?
- **Missing Features**: What's needed for production?
- **Performance**: Any speed or usability issues?
- **Business Value**: How would this impact your operations?

---

This POC demonstrates the potential of MapBox for real estate intelligence. The smooth performance, rich data visualization, and professional interface showcase how Project Locus could revolutionize real estate decision-making in India.