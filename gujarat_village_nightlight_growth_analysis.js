// ===========================================
// GUJARAT VILLAGE ECONOMIC GROWTH ANALYSIS
// USING VIIRS NIGHTLIGHT DATA
// ===========================================



// -------------------------------------------
// 1. LOAD GUJARAT VILLAGE BOUNDARIES
// -------------------------------------------

// Load Gujarat village boundary dataset
var villages = ee.FeatureCollection(

  // Uploaded Earth Engine asset
  "users/upadhyayroshan2023/GUJARAT_VILLAGES"
);



// -------------------------------------------
// 2. CENTER MAP ON GUJARAT
// -------------------------------------------

// Set map center coordinates
// Longitude = 72.5714
// Latitude = 23.0225
// Zoom level = 7
Map.setCenter(72.5714, 23.0225, 7);



// -------------------------------------------
// 3. CHECK TOTAL NUMBER OF VILLAGES
// -------------------------------------------

// Print total village count in console
print("Total Villages:", villages.size());



// -------------------------------------------
// 4. LOAD VIIRS NIGHTLIGHT DATA
// -------------------------------------------


// Load 2019 nighttime light data
var viirs2019 = ee.ImageCollection(

  // VIIRS monthly nightlight dataset
  "NOAA/VIIRS/DNB/MONTHLY_V1/VCMSLCFG"
)

  // Filter only 2019 data
  .filterDate(
    '2019-01-01',
    '2019-12-31'
  );



// Load 2024 nighttime light data
var viirs2024 = ee.ImageCollection(

  // VIIRS monthly nightlight dataset
  "NOAA/VIIRS/DNB/MONTHLY_V1/VCMSLCFG"
)

  // Filter only 2024 data
  .filterDate(
    '2024-01-01',
    '2024-12-31'
  );



// -------------------------------------------
// CONVERT IMAGE COLLECTIONS TO SINGLE IMAGES
// -------------------------------------------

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



// -------------------------------------------
// 5. CALCULATE GROWTH
// -------------------------------------------

// Calculate village growth image
var growth = image2024

  // Difference between 2024 and 2019
  .subtract(image2019)

  // Normalize using 2019 values
  // +1 avoids divide-by-zero errors
  .divide(image2019.add(1));



// -------------------------------------------
// 6. VISUALIZATION
// -------------------------------------------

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



// Add growth map layer
Map.addLayer(

  // Growth image
  growth,

  // Visualization settings
  visParams,

  // Layer name
  'Village Growth'
);



// -------------------------------------------
// OPTIONAL VILLAGE BOUNDARIES
// -------------------------------------------

// Add village boundary outlines
Map.addLayer(

  // Style village polygons
  villages.style({

    // Boundary color
    color: 'white',

    // Transparent fill
    fillColor: '00000000',

    // Boundary width
    width: 1
  }),

  // Empty visualization dictionary
  {},

  // Layer name
  'Village Boundaries'
);



// -------------------------------------------
// 7. CALCULATE VILLAGE GROWTH SCORES
// -------------------------------------------

// Calculate average growth score for each village
var stats = growth.reduceRegions({

  // Village polygons
  collection: villages,

  // Mean reducer calculates average value
  reducer: ee.Reducer.mean(),

  // Spatial resolution in meters
  scale: 500
});



// -------------------------------------------
// 8. CHECK RESULTS
// -------------------------------------------

// Print total result count
print("Total Results:", stats.size());



// Preview first 10 villages
print("Sample Village Stats:", stats.limit(10));



// -------------------------------------------
// 9. EXPORT RESULTS
// -------------------------------------------

// Export village growth scores as CSV
Export.table.toDrive({

  // Dataset to export
  collection: stats,

  // Export file name
  description: 'gujarat_village_growth',

  // Export format
  fileFormat: 'CSV'
});