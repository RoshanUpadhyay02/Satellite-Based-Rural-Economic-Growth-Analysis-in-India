// ====================================
// INDIA NIGHTLIGHT GROWTH ANALYSIS
// ====================================


// ------------------------------------
// CENTER MAP ON INDIA
// ------------------------------------

// Set map center coordinates for India
// Longitude = 78.9629
// Latitude = 22.5937
// Zoom level = 5
Map.setCenter(78.9629, 22.5937, 5);



// ------------------------------------
// LOAD INDIA BOUNDARY
// ------------------------------------

// Load India national boundary dataset
var india = ee.FeatureCollection(
  "FAO/GAUL/2015/level0"
)

  // Keep only features where country name = India
  .filter(
    ee.Filter.eq('ADM0_NAME', 'India')
  );



// ------------------------------------
// LOAD DISTRICT BOUNDARIES
// ------------------------------------

// Load district-level administrative boundaries
var districts = ee.FeatureCollection(
  "FAO/GAUL/2015/level2"
)

  // Keep only Indian districts
  .filter(
    ee.Filter.eq('ADM0_NAME', 'India')
  );



// ====================================
// LOAD VIIRS NIGHTLIGHT DATA
// ====================================


// ------------------------------------
// LOAD 2019 NIGHTLIGHT DATA
// ------------------------------------

// Load VIIRS monthly nighttime light dataset
var viirs2019 = ee.ImageCollection(
  "NOAA/VIIRS/DNB/MONTHLY_V1/VCMSLCFG"
)

  // Select data from 2019 only
  .filterDate(
    '2019-01-01',
    '2019-12-31'
  );



// ------------------------------------
// LOAD 2024 NIGHTLIGHT DATA
// ------------------------------------

// Load VIIRS monthly nighttime light dataset
var viirs2024 = ee.ImageCollection(
  "NOAA/VIIRS/DNB/MONTHLY_V1/VCMSLCFG"
)

  // Select data from 2024 only
  .filterDate(
    '2024-01-01',
    '2024-12-31'
  );



// ------------------------------------
// CONVERT IMAGE COLLECTIONS TO SINGLE IMAGES
// ------------------------------------

// Create average 2019 nightlight image
var image2019 = viirs2019

  // Average all monthly images
  .mean()

  // Select average radiance band
  .select('avg_rad');



// Create average 2024 nightlight image
var image2024 = viirs2024

  // Average all monthly images
  .mean()

  // Select average radiance band
  .select('avg_rad');



// ====================================
// CALCULATE GROWTH
// ====================================

// Calculate growth between 2019 and 2024
var growth = image2024

  // Subtract 2019 brightness from 2024 brightness
  .subtract(image2019)

  // Normalize using 2019 values
  // +1 avoids divide-by-zero errors
  .divide(image2019.add(1));



// ====================================
// VISUALIZATION
// ====================================

// Visualization settings
var visParams = {

  // Minimum displayed value
  min: -1,

  // Maximum displayed value
  max: 3,

  // Color palette
  // Blue = decline
  // White = stable
  // Green = growth
  palette: ['blue', 'white', 'green']
};



// Add growth layer to map
Map.addLayer(

  // Clip visualization to India boundary
  growth.clip(india),

  // Visualization settings
  visParams,

  // Layer name
  'Nightlight Growth'
);



// ====================================
// DISTRICT ANALYSIS
// ====================================

// Calculate average growth score for each district
var stats = growth.reduceRegions({

  // District polygons
  collection: districts,

  // Mean reducer calculates average value
  reducer: ee.Reducer.mean(),

  // Spatial resolution in meters
  scale: 5000
});



// Print sample district results
print(stats.limit(5));



// ====================================
// EXPORT RESULTS
// ====================================

// Export district-level results to Google Drive
Export.table.toDrive({

  // Dataset to export
  collection: stats,

  // Export file name
  description: 'india_district_growth',

  // Export format
  fileFormat: 'CSV'
});