// ===========================================
// GUJARAT NIGHTLIGHT VISUALIZATION
// FOR PRESENTATION SCREENSHOTS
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
// 3. LOAD VIIRS NIGHTLIGHT DATA
// -------------------------------------------


// Load 2019 nighttime light dataset
var viirs2019 = ee.ImageCollection(

  // VIIRS monthly nighttime light dataset
  "NOAA/VIIRS/DNB/MONTHLY_V1/VCMSLCFG"
)

  // Filter only 2019 data
  .filterDate(
    '2019-01-01',
    '2019-12-31'
  );



// Load 2024 nighttime light dataset
var viirs2024 = ee.ImageCollection(

  // VIIRS monthly nighttime light dataset
  "NOAA/VIIRS/DNB/MONTHLY_V1/VCMSLCFG"
)

  // Filter only 2024 data
  .filterDate(
    '2024-01-01',
    '2024-12-31'
  );



// -------------------------------------------
// 4. CONVERT IMAGE COLLECTIONS TO SINGLE IMAGES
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
// 5. CALCULATE GROWTH IMAGE
// -------------------------------------------

// Calculate nightlight growth image
var growth = image2024

  // Difference between 2024 and 2019
  .subtract(image2019)

  // Normalize using 2019 values
  // +1 avoids divide-by-zero errors
  .divide(image2019.add(1));



// -------------------------------------------
// 6. VISUALIZATION PARAMETERS
// -------------------------------------------


// Visualization settings for nightlights
var nightVis = {

  // Minimum brightness value
  min: 0,

  // Maximum brightness value
  max: 20,

  // Color palette
  palette: [

    // Low brightness
    'black',

    // Increasing brightness
    'purple',
    'blue',
    'cyan',
    'green',
    'yellow',
    'orange',

    // Highest brightness
    'red'
  ]
};



// Visualization settings for growth map
var growthVis = {

  // Minimum growth value
  min: -1,

  // Maximum growth value
  max: 3,

  // Color palette
  // Blue = decline
  // White = stable
  // Green = growth
  palette: ['blue', 'white', 'green']
};



// -------------------------------------------
// 7. ADD MAP LAYERS
// -------------------------------------------


// Add 2019 nightlight layer
Map.addLayer(

  // 2019 image
  image2019,

  // Visualization settings
  nightVis,

  // Layer name
  '2019 Nightlights'
);



// Add 2024 nightlight layer
Map.addLayer(

  // 2024 image
  image2024,

  // Visualization settings
  nightVis,

  // Layer name
  '2024 Nightlights'
);



// Add growth layer
Map.addLayer(

  // Growth image
  growth,

  // Visualization settings
  growthVis,

  // Layer name
  'Growth Map'
);



// -------------------------------------------
// OPTIONAL VILLAGE BOUNDARIES
// -------------------------------------------

// Add village outlines for geographic reference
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
// 8. PRINT BASIC INFORMATION
// -------------------------------------------

// Print total village count
print("Total Villages:", villages.size());



// Print layer information
print("2019 Image:", image2019);

print("2024 Image:", image2024);

print("Growth Image:", growth);