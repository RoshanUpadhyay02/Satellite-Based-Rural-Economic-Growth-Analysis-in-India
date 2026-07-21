# Google Earth Engine Setup & Running Guide

This project uses **Google Earth Engine (GEE)** for district and village-level nightlight growth analysis.

---

# Step 1 — Create a Google Account

If you already have a Gmail account, you can skip this step.

Otherwise, create a Google account here:

[Google Accounts](https://accounts.google.com)

---

# Step 2 — Open Google Earth Engine

Go to:

[Google Earth Engine](https://earthengine.google.com/)

---

# Step 3 — Sign Up for Earth Engine

1. Click **Get Started** or **Sign Up**
2. Fill in:
   - Name
   - Email
   - Intended usage:
     - Research
     - Education
3. Accept the terms and conditions
4. Submit the application

---

# Step 4 — Wait for Approval

Approval is usually instant or takes only a few minutes.

After approval, you will get access to the **Earth Engine Code Editor**.

---

# Step 5 — Open the Earth Engine Code Editor

Open:

[Earth Engine Code Editor](https://code.earthengine.google.com/)

This is where all scripts will be executed.

---

# Step 6 — Create a New Script

1. In the left panel, open **Scripts**
2. Click **NEW**
3. Create a script named:

```text
india_district_nightlight_growth_analysis
```

4. Paste the provided code into the editor.

---

# Step 7 — Run the Script

Click the **RUN** button at the top center of the editor.

---

# Step 8 — View Outputs

After execution, you will see:

- Map layers
- Console outputs
- Printed analysis results

---

# Step 9 — Upload Village Files

For Gujarat village-level analysis:

1. Open **Assets** from the left panel
2. Click **NEW**
3. Choose **Table Upload**
4. Upload:

```text
GUJARAT_VILLAGES.zip
```

---

# Step 10 — Wait for Upload Completion

Wait until the upload status changes to:

```text
READY
```

or

```text
COMPLETED
```

---

# Step 11 — Copy the Asset Path

Example asset path:

```javascript
projects/your-project/assets/GUJARAT_VILLAGES
```

Use it in the code like this:

```javascript
var villages = ee.FeatureCollection(
  "projects/your-project/assets/GUJARAT_VILLAGES"
);
```

---

# Step 12 — Run Gujarat Village Analysis Script

1. Create a new script named:

```text
gujarat_village_nightlight_growth_analysis
```

2. Paste the Gujarat analysis code
3. Click **RUN**

---

# Step 13 — Export CSV Results

When the export task appears:

1. Open the **Tasks** panel
2. Click **RUN** for the export task

---

# Step 14 — Download the CSV File

After export completion, the CSV file will appear in your Google Drive.

Example:

```text
gujarat_village_growth.csv
```

---

# Step 15 — Run Python Ranking Script

You can run the ranking script using:

- Jupyter Notebook
- Google Colab
- VS Code

Install pandas if required:

```bash
pip install pandas
```

Then execute the ranking script.

---

# Final Outputs

After running all scripts, you will obtain:

- District growth analysis
- Village growth analysis
- Growth maps
- Screenshots
- Top 100 villages
- CSV output files

---

# References

## Gujarat Villages GeoJSON File

[INDIAN SHAPEFILES Repository](https://github.com/datta07/INDIAN-SHAPEFILES/blob/master/STATES/ANDHRA%20PRADESH/ANDHRA%20PRADESH_VILLAGES.geojson)

Used for obtaining village-level GeoJSON data.

---

## GeoJSON to Shapefile Conversion Tool

[Mapshaper](https://mapshaper.org/)

Used to convert `.geojson` files into `.zip` shapefile format for Earth Engine uploads.

---








=================================================================================================================================================================
# Project Setup and Execution Guide (Windows)

This project is provided as a Jupyter Notebook (`.ipynb`) file and can be run using Python with Miniconda.


# 1. Install Miniconda

Download Miniconda from the official website:

[Download Miniconda](https://www.anaconda.com/docs/getting-started/miniconda)

## Installation Steps

1. Download the Windows installer
2. Open the installer
3. Click **Next**
4. Accept the license agreement
5. Choose **Just Me**
6. Select installation location
7. Keep default settings
8. Click **Install**
9. Finish installation


---

# 2. Open Terminal / Anaconda Prompt

Open Anaconda Prompt from the Start Menu.

---

# 3. Create a Conda Environment

Create a new environment named `myenv` with Python 3.10:

```bash
conda create -n myenv python=3.10 -y
```

Explanation:

- `conda create` → creates environment
- `-n myenv` → environment name
- `python=3.10` → Python version
- `-y` → automatically confirms installation

---

# 4. Activate the Environment

Activate the environment:

```bash
conda activate myenv
```

After activation, your terminal should look similar to:

```bash
(myenv)
```

---

# 5. Install Jupyter Notebook

Install Jupyter Notebook:

```bash
conda install jupyter -y
```

---

# 6. Install Required Libraries

Install common libraries:

```bash
pip install pandas numpy matplotlib scikit-learn
```
---

# 7. Navigate to the Project Folder

Move to the folder containing the notebook file.

## Example

```bash
cd Desktop/MyProject
```

---

# 8. Launch Jupyter Notebook

Start Jupyter Notebook:

```bash
jupyter notebook
```

A browser window will automatically open.

---

# 10. Open the Notebook

In Jupyter Notebook:

1. Locate your `.ipynb` file
2. Click the notebook file
3. The notebook will open

---