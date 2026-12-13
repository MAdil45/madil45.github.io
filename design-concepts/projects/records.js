// Years refer to repository creation, except GeoS2Py, dated by its public AGU abstract.
const projects = [
  {
    id: 'sound', keywords: ['Ubuntu', 'Audio metering', 'GTK'],
    artifact: 'Live audio meter', year: 2026, title: 'Sound Control', kind: 'Ubuntu app', mark: '◉',
    repo: 'ubuntu_sound_app', branch: 'codex/sound-control',
    purpose: 'Adjust Ubuntu audio and watch the signal level from one compact desktop dial.',
    output: 'The dial and slider follow system volume. Switch between speakers and headphones, mute playback, or meter the microphone.',
    image: 'sound', caption: 'The Ubuntu interface with its volume dial and live meter. Screenshot from the project README.',
    resource: ['Linux setup', '#install']
  },
  {
    id: 'chla', keywords: ['Sentinel-2', 'Chlorophyll-a', 'Regression'],
    artifact: 'Chlorophyll-a estimates', year: 2026, title: 'Sentinel-2 chlorophyll', kind: 'Remote sensing', mark: 'B05',
    repo: 'sentinel2_chla', purpose: 'Estimate chlorophyll-a from Sentinel-2 reflectance and field sampling data.',
    output: 'The notebook compares random forest, XGBoost, and support vector regression. Inspect observed versus predicted concentrations and explore the accompanying band data.',
    image: 'chla', caption: 'Random forest evaluation from the chlorophyll-a notebook.',
    resource: ['Open notebook', 'Augmented_Data_Reflective_Indices_To_Chla.ipynb'],
    extra: ['Band data', 'Bands_Data_with_Windows_Entries.csv']
  },
  {
    id: 'usage', keywords: ['Linux', 'Plan limits', 'Desktop widget'],
    artifact: 'Plan usage and reset times', year: 2026, title: 'AI Usage Widget', kind: 'Linux app', mark: '5h',
    repo: 'usage_limit_app', purpose: 'Keep ChatGPT/Codex and Claude plan limits visible on a Linux desktop.',
    output: 'A movable widget shows five-hour and weekly usage with reset information. The README explains the local Codex connection and the Chrome companion for Claude.',
    image: 'usage', caption: 'AI Usage Widget showing ChatGPT session and weekly usage, with reset times for each limit.',
    resource: ['Run the widget', '#run']
  },
  {
    id: 'geos2py', keywords: ['Sentinel-2', 'Imagery access', 'Python'],
    artifact: 'Imagery-access workflow', year: 2024, title: 'GeoS2Py', kind: 'In development', mark: 'S2',
    purpose: 'A Python tool in development for selecting and downloading Sentinel-2 imagery for an area of interest.',
    output: 'The intended output is a Sentinel-2 imagery collection for a study area. Explore the project through its 2024 AGU presentation record and development update.',
    image: '../../assets/research/geos2py.webp', caption: 'Website schematic of the imagery-access workflow.',
    resource: ['AGU abstract record', 'https://scholar.google.com/citations?view_op=view_citation&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:kNdYIx-mwKoC'],
    extra: ['Project update', 'https://madil45.github.io/']
  },
  {
    id: 'landsat', keywords: ['Landsat 8/9', 'Thermal bands', 'Earth Engine'],
    artifact: 'Temperature TIFFs', year: 2023, title: 'Landsat thermal imagery', kind: 'Earth Engine', mark: 'B10',
    repo: 'Landsat_Temperature_Data', purpose: 'Turn Landsat 8 and 9 thermal-band digital numbers into temperature rasters.',
    output: 'Earth Engine scripts export bands 10 and 11 to Drive. The Python notebook reads scene metadata, converts the values, and writes temperature TIFFs.',
    resource: ['Processing notebook', 'script_to_process_landsat_imagery.ipynb'],
    extra: ['Landsat 9 export', 'Landsat_9_data_download.js']
  },
  {
    id: 'energy', keywords: ['XGBoost', 'PJM', 'Time series'],
    artifact: 'Hourly demand forecasts', year: 2023, title: 'Hourly energy forecasts', kind: 'Time series', mark: 'MW',
    repo: 'time_series_forecasting_with_xgboost-', purpose: 'Use XGBoost to forecast hourly electricity consumption from PJM demand records.',
    output: 'Compare measured and predicted megawatts over time. A second notebook explores lag features and time-series cross-validation.',
    image: 'energy', caption: 'Measured and predicted electricity use from the energy forecasting notebook.',
    resource: ['Forecast notebook', 'energy_consumption_forecasting.ipynb'],
    extra: ['Advanced methods', 'time_series_forecasting_advance_methods.ipynb']
  },
  {
    id: 'diabetes', keywords: ['Logistic regression', 'Cross-validation'],
    artifact: 'Cross-validation scores', year: 2023, title: 'Diabetes classification', kind: 'Machine learning', mark: '0/1',
    repo: 'diabetes_prediction', purpose: 'Explore logistic regression on the Pima Indians Diabetes dataset.',
    output: 'The notebook normalizes features, tests polynomial terms, and compares cross-validation scores while tuning the classifier.',
    resource: ['Open notebook', 'diabetes_prediction.ipynb'], extra: ['Dataset', 'data/diabetes.csv']
  },
  {
    id: 'face', keywords: ['MediaPipe', 'OpenCV', 'Face mesh'],
    artifact: 'Live face mesh', year: 2022, title: 'Facial landmarks', kind: 'Computer vision', mark: '468',
    repo: 'facial_landmarks_detection_OpenCV_mediaPipe', purpose: 'Locate 468 facial landmarks in a live webcam feed using MediaPipe and OpenCV.',
    output: 'Run the notebook with a local webcam to draw a face mesh and customize the contours around eyes, nose, and lips.',
    resource: ['Webcam notebook', 'facial_land_mark_detection_using_opencv.ipynb']
  },
  {
    id: 'emoji', keywords: ['LSTM', 'Word embeddings', 'Text classification'],
    artifact: 'Sentence and emoji pairs', year: 2022, title: 'Text to emoji', kind: 'Language modeling', mark: '☺',
    repo: 'emoji_prediction_using_LSTM', purpose: 'Predict an emoji for a short sentence using pretrained word embeddings and an LSTM.',
    output: 'The notebook prints test sentences alongside their predicted emojis. Inspect the labeled examples in the accompanying CSV.',
    resource: ['Open notebook', 'text_to_emoji.ipynb'], extra: ['Training examples', 'emoji_data.csv']
  }
];

const workshops = [
  {
    id: 'emulators', keywords: ['Hydrology', 'Emulation', 'Partial dependence'],
    artifact: 'Simulator response plots', year: 2026, title: 'Training ML emulators', kind: 'CIROH DevCon', mark: 'ƒ(x)',
    repo: 'training-ml-emulators', purpose: 'Train random forest, LightGBM, and XGBoost emulators on simulations of Missisquoi Bay, Lake Champlain. Predict mean surface chlorophyll-a and classify the bay’s trophic state across climate and phosphorus-management scenarios.',
    output: 'Evaluate predictions on held-out simulations, rank influential inputs, and use bootstrapped partial dependence plots to see how consistently the models respond to changes in those inputs.',
    image: 'emulators', caption: 'Random forest predictions compared with simulator output in the workshop notebook.',
    resource: ['Workshop notebook', 'DevCon_Emulators_BestModel_PDPs.ipynb'],
    extra: ['Related paper', 'https://doi.org/10.3390/w18010079']
  }
];
