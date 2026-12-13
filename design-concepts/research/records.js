const scholarCitations = { total: 57, checked: '2026-12-12' };

// Issue years for articles and conference years for abstracts.
const researchRecords = [
  {
    year: 2026, type: 'Publication', venue: 'IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing', label: 'Forecasting blooms in Lake Champlain',
    citations: 2, scholarUrl: 'https://scholar.google.com/citations?view_op=view_citation&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:_kc_bZDykSQC',
    title: 'From Remote Sensing to Multiple Time-Horizons Forecasts: Transformers Model for CyanoHAB Intensity in Lake Champlain',
    figure: {"image": "lake-forecasts.webp", "caption": "Forecasts and satellite observations for Missisquoi Bay at lead times of 1, 7, and 14 days in July 2024.", "credit": "Adil et al. · Fig. 11, author version", "source": "https://arxiv.org/html/2512.06598v1#S8.F11"},
    summary: 'Can a satellite record give a lake manager advance warning? The study combines a satellite cyanobacteria index with surface temperature to forecast bloom intensity classes in Lake Champlain at horizons of up to 14 days.',
    keywords: ["Satellite time series", "Lake Champlain", "Bloom forecasting"],
    takeaways: ["Combines satellite estimates of bloom intensity and surface temperature.", "Uses a Transformer and a bidirectional LSTM to forecast satellite-derived intensity classes.", "Reported F1 scores range from 89.5% at one day to 78.9% at 14 days."],
    abstractUrl: 'https://arxiv.org/abs/2512.06598',
    steps: ['Satellite index + temperature', 'Transformer + BiLSTM', '1–14 day forecasts'],
    url: 'https://doi.org/10.1109/JSTARS.2026.3656470'
  }, {
    year: 2026, type: 'Publication', venue: 'Water', label: 'Tracing distant drivers of water quality',
    citations: 2, scholarUrl: 'https://scholar.google.com/citations?view_op=view_citation&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:4TOpqqG69KYC',
    title: 'Machine-Learned Emulators for Teleconnection Discovery and Uncertainty Quantification in Coupled Human–Natural Systems',
    figure: {"image": "water-emulators.webp", "caption": "Climate, land use, and hydrology drive the lake model that supplies training data for the emulators.", "credit": "Zia et al. · Fig. 1, Water", "source": "https://www.mdpi.com/2073-4441/18/1/79#fig1-water-18-00079"},
    summary: 'How do climate and nutrient-management choices propagate through a watershed? The authors train six emulators on simulated scenarios to investigate drivers of water quality and uncertainty in Missisquoi Bay.',
    keywords: ["Water quality", "Teleconnections", "Missisquoi Bay"],
    takeaways: ["Trains six emulators on simulated climate and nutrient-management scenarios.", "Examines how changes across the watershed affect water quality in Missisquoi Bay.", "Uses the emulators to explore uncertainty in the coupled system."],
    abstractUrl: 'https://www.mdpi.com/2073-4441/18/1/79#abstract',
    steps: ['Climate + management scenarios', 'Six model emulators', 'Water-quality drivers'],
    url: 'https://doi.org/10.3390/w18010079'
  }, {
    year: 2026, type: 'Abstract', venue: 'CIROH Training and Developers Conference · Poster', label: 'Estimating rain where radar is blocked',
    title: 'Reliability Aware Multi-Source Fusion for QPE Bias Correction in Radar-Blocked and Gauge-Sparse Regions',
    figure: {"image": "radar-blockage.webp", "caption": "Terrain blocks the radar beam while sparse gauges leave gaps in estimates of mountain rainfall."},
    summary: 'Mountain terrain can block a radar beam, and nearby gauges may be sparse. This poster proposes combining radar, gauge influence, terrain and weather guidance to estimate hourly rainfall and the confidence in each estimate.',
    keywords: ["Precipitation", "Radar", "Uncertainty"],
    takeaways: ["Addresses radar blockage and sparse rain-gauge coverage.", "Proposes weighting training data by the reliability of each location\u2019s observations.", "Targets hourly rainfall estimates with a confidence estimate for each pixel."],
    steps: ['Radar + gauges + terrain', 'Reliability weighting', 'Rainfall + confidence'],
    url: 'https://ciroh.ua.edu/abstracts/componentizing-the-hbv-hydrological-model-using-the-basic-model-interface-integration-and-multi-model-applications-in-the-nextgen-framework-2/'
  }, {
    year: 2024, type: 'Abstract', venue: 'CIROH Training and Developers Conference', label: 'Reusable inputs for water forecasts',
    title: 'Data Acquisition Framework Design for Model Input Data',
    figure: {"image": "data-acquisition.webp", "caption": "Acquisition modules convert weather, gauge, and raster inputs to a common format for modeling."},
    summary: 'Forecasting teams often need the same observations in different formats. This conference abstract describes Python modules that collect weather and hydrology products into a common structure before writing model-specific inputs.',
    keywords: ["Data acquisition", "Hydrology", "Python"],
    takeaways: ["Organizes weather and hydrology data acquisition into reusable Python modules.", "Uses common parameters and a standard data structure across sources.", "Converts the collected data into the formats individual models require."],
    steps: ['Weather + water products', 'Common data structure', 'Model-ready inputs'],
    url: 'https://ciroh.ua.edu/abstracts/data-acquisition-framework-design-for-model-input-data/'
  }, {
    year: 2024, type: 'Abstract', venue: 'CIROH Training and Developers Conference · Lightning talk', label: 'Building regional rainfall workflows',
    title: 'Next Generation QPE Workflow for RFC Operations',
    figure: {"image": "rainfall-fusion.webp", "caption": "Radar, rain gauges, and satellite observations contribute to a regional rainfall estimate."},
    summary: 'River Forecast Centers combine several observing systems to estimate rainfall. This abstract outlines modular tools that forecasters could configure to use regional data and prepare precipitation inputs for hydrologic models.',
    keywords: ["Rainfall", "River forecasting", "Data fusion"],
    takeaways: ["Describes the rainfall estimation workflow used by River Forecast Centers.", "Proposes modular fusion tools that forecasters could configure with regional observations.", "Aims to supply rainfall inputs to hydrologic models, including NextGen."],
    steps: ['Regional observations', 'Configurable fusion tools', 'Hydrologic model inputs'],
    url: 'https://ciroh.ua.edu/abstracts/next-generation-qpe-workflow-for-rfc-operations/'
  }, {
    year: 2024, type: 'Abstract', venue: 'AGU Fall Meeting', label: 'Modeling inland-water chlorophyll',
    citations: 0, scholarUrl: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:8k81kl-MbHgC',
    title: 'AI Framework to Model Chlorophyll Concentration Using Sentinel 2 Data in Inland Waters Across CONUS',
    figure: {"image": "inland-chlorophyll.webp", "caption": "Satellite measurements of light reflected from inland water inform estimates of chlorophyll concentration."},
    summary: 'This AGU abstract describes modeling chlorophyll concentrations in inland waters across the contiguous United States using Sentinel-2 observations.',
    steps: ['Sentinel-2 observations', 'AI framework', 'Chlorophyll estimates'],
    takeaways: ['Uses Sentinel-2 imagery as the observational input.', 'Focuses on chlorophyll concentration in inland waters.', 'Covers the contiguous United States.'],
    keywords: ['Sentinel-2', 'Chlorophyll', 'Inland waters'],
    url: 'https://agu.confex.com/agu/agu24/meetingapp.cgi/Paper/1567365'
  },
  {
    "year": 2020,
    "type": "Publication",
    "venue": "IEEE Access",
    "label": "Cross-resolution person re-identification",
    "title": "Multi scale-adaptive super-resolution person re-identification using GAN",
    figure: {"image": "super-resolution.webp", "caption": "A low-resolution person image is reconstructed for matching against candidate identities."},
    "summary": "Addresses matching people across images acquired at different resolutions. Combines multi-scale super-resolution and identity learning in a common framework.",
    "citations": 32,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:d1gkVwhDpl0C",
    "keywords": [
      "Low-resolution images",
      "GAN super-resolution",
      "Person matching"
    ],
    "steps": [
      "Low-resolution images",
      "GAN super-resolution",
      "Person matching"
    ],
    "takeaways": [
      "Addresses matching people across images acquired at different resolutions.",
      "Combines multi-scale super-resolution and identity learning in a common framework."
    ],
    "url": "https://doi.org/10.1109/ACCESS.2020.3023594"
  },
  {
    "year": 2020,
    "type": "Publication",
    "venue": "International Journal of Advanced Computer Science and Applications",
    "label": "Sentiment in Roman Urdu",
    "title": "Lexical variation and sentiment analysis of Roman Urdu sentences with deep neural networks",
    figure: {"image": "roman-urdu.webp", "caption": "Word embeddings pass through attention and a bidirectional LSTM to classify sentiment in Roman Urdu.", "credit": "Manzoor et al. · Fig. 2, IJACSA", "source": "https://thesai.org/Downloads/Volume11No2/Paper_90-Lexical_Variation_and_Sentiment_Analysis.pdf#page=4"},
    "summary": "Examines how spelling and lexical variation affect sentiment classification. Compares a self-attention bidirectional LSTM on preprocessed and normalized text.",
    "citations": 20,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:2osOgNQ5qMEC",
    "keywords": [
      "Roman Urdu sentences",
      "Self-attention + BiLSTM",
      "Sentiment classification"
    ],
    "steps": [
      "Roman Urdu sentences",
      "Self-attention + BiLSTM",
      "Sentiment classification"
    ],
    "takeaways": [
      "Examines how spelling and lexical variation affect sentiment classification.",
      "Compares a self-attention bidirectional LSTM on preprocessed and normalized text."
    ],
    "url": "https://doi.org/10.14569/IJACSA.2020.0110290"
  },
  {
    "year": 2018,
    "type": "Publication",
    "venue": "IEEE International Conference on Progress in Informatics and Computing",
    "label": "Re-ranking person matches",
    "title": "Synchronized ReID with expanded cross neighborhood re ranking",
    figure: {"image": "person-ranking.webp", "caption": "Neighbourhood agreement moves a matching candidate higher in a person re-identification ranking."},
    "summary": "Learns local and global features for person re-identification. Uses expanded cross-neighborhood information to reorder candidate matches.",
    "citations": 1,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:9yKSN-GCB0IC",
    "keywords": [
      "Person images",
      "Local and global features",
      "Re-ranked matches"
    ],
    "steps": [
      "Person images",
      "Local and global features",
      "Re-ranked matches"
    ],
    "takeaways": [
      "Learns local and global features for person re-identification.",
      "Uses expanded cross-neighborhood information to reorder candidate matches."
    ],
    "url": "https://doi.org/10.1109/PIC.2018.8706289"
  },
  {
    "year": 2026,
    "type": "Publication",
    "venue": "Practice and Experience in Advanced Research Computing (PEARC)",
    "label": "Operational precipitation estimation",
    "title": "NGPE: A Next-Generation Operational Workflow for Precipitation Estimation at River Forecast Centers",
    figure: {"image": "ngpe.webp", "caption": "A gridded precipitation estimate supplies rainfall inputs for operational river forecasting."},
    "summary": "Describes an operational workflow for precipitation estimation. Focuses on the needs of River Forecast Centers.",
    "citations": 0,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:dhFuZR0502QC",
    "keywords": [
      "Precipitation data",
      "NGPE workflow",
      "River Forecast Centers"
    ],
    "steps": [
      "Precipitation data",
      "NGPE workflow",
      "River Forecast Centers"
    ],
    "takeaways": [
      "Describes an operational workflow for precipitation estimation.",
      "Focuses on the needs of River Forecast Centers."
    ],
    "url": "https://doi.org/10.1145/3785462.3815835"
  },
  {
    "year": 2025,
    "type": "Abstract",
    "venue": "AGU Fall Meeting · H34D-06",
    "label": "Forecasting satellite bloom indices",
    "title": "Multi Modal Learning for Forecasting Maximum Chlorophyll Index and Peak Height in Lake Champlain",
    figure: {"image": "optical-forecast.webp", "caption": "The solid traces represent observed MCI and peak height. Dashed traces illustrate future estimates."},
    "summary": "Studies forecasts of the Maximum Chlorophyll Index and peak height in Lake Champlain. Uses multiple data sources to model these optical indicators.",
    "citations": 0,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:QIV2ME_5wuYC",
    "keywords": [
      "Lake Champlain",
      "Multi-modal learning",
      "MCI and peak height"
    ],
    "steps": [
      "Lake Champlain",
      "Multi-modal learning",
      "MCI and peak height"
    ],
    "takeaways": [
      "Studies forecasts of the Maximum Chlorophyll Index and peak height in Lake Champlain.",
      "Uses multiple data sources to model these optical indicators."
    ],
    "url": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:QIV2ME_5wuYC"
  },
  {
    "year": 2025,
    "type": "Abstract",
    "venue": "AGU Fall Meeting · H41P-1396",
    "label": "Bloom early warning in northeastern Lake Champlain",
    "title": "Advancing Predictive Skill of a Cyanobacterial HAB Integrated Early Warning System in Northeastern Lake Champlain Toward Operational Implementation",
    figure: {"image": "bloom-warning.webp", "caption": "A forecast translates information about lake conditions into an early warning of bloom risk."},
    "summary": "Examines the predictive skill of an integrated cyanobacterial bloom early warning system. Focuses on the steps toward operational use in northeastern Lake Champlain.",
    "citations": 0,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:9ZlFYXVOiuMC",
    "keywords": [
      "Northeastern Lake Champlain",
      "Bloom early warning",
      "Predictive skill"
    ],
    "steps": [
      "Northeastern Lake Champlain",
      "Bloom early warning",
      "Predictive skill"
    ],
    "takeaways": [
      "Examines the predictive skill of an integrated cyanobacterial bloom early warning system.",
      "Focuses on the steps toward operational use in northeastern Lake Champlain."
    ],
    "url": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:9ZlFYXVOiuMC"
  },
  {
    "year": 2025,
    "type": "Abstract",
    "venue": "AGU Fall Meeting · H41Q-1409",
    "label": "AI-enabled precipitation workflows",
    "title": "Next Generation AI-Enabled Precipitation Estimate Workflows for River Forecast Centers",
    figure: {"image": "ai-rain.webp", "caption": "A learning model combines observations to estimate the spatial distribution of rainfall."},
    "summary": "Examines how AI can support precipitation estimation. Focuses on operational workflows for River Forecast Centers.",
    "citations": 0,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:mVmsd5A6BfQC",
    "keywords": [
      "Precipitation data",
      "AI-enabled estimation",
      "River forecasting"
    ],
    "steps": [
      "Precipitation data",
      "AI-enabled estimation",
      "River forecasting"
    ],
    "takeaways": [
      "Examines how AI can support precipitation estimation.",
      "Focuses on operational workflows for River Forecast Centers."
    ],
    "url": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:mVmsd5A6BfQC"
  },
  {
    "year": 2024,
    "type": "Abstract",
    "venue": "AGU Fall Meeting · GC53A-0347",
    "label": "Simplifying Sentinel-2 data access",
    "title": "GeoS2Py: Simplifying Advanced Sentinel-2 Data Access",
    figure: {"image": "geos2py.webp", "caption": "GeoS2Py helps researchers select and access Sentinel-2 imagery for an area of interest."},
    "summary": "Presents GeoS2Py as a tool for accessing Sentinel-2 observations. Focuses on simplifying the data-access stage of remote sensing research.",
    "citations": 0,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:kNdYIx-mwKoC",
    "keywords": [
      "Sentinel-2 imagery",
      "GeoS2Py",
      "Data access"
    ],
    "steps": [
      "Sentinel-2 imagery",
      "GeoS2Py",
      "Data access"
    ],
    "takeaways": [
      "Presents GeoS2Py as a tool for accessing Sentinel-2 observations.",
      "Focuses on simplifying the data-access stage of remote sensing research."
    ],
    "url": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:kNdYIx-mwKoC"
  },
  {
    "year": 2024,
    "type": "Abstract",
    "venue": "AGU Fall Meeting · H53J-1213",
    "label": "Evaluating bloom forecasts across scales",
    "title": "A Framework for Assessing Forecast Skill across Scales in Integrated Early Warning Systems: Insights from cyanoHAB-IEWS in Northeastern Lake Champlain",
    figure: {"image": "spatial-scales.webp", "caption": "A fine-resolution field is grouped into progressively larger areas to examine forecast skill across scales."},
    "summary": "Examines forecast skill at multiple scales in an integrated early warning system. Uses the bloom forecasting system in northeastern Lake Champlain as its case study.",
    "citations": 0,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:3fE2CSJIrl8C",
    "keywords": [
      "Integrated early warning",
      "Cross-scale evaluation",
      "Forecast skill"
    ],
    "steps": [
      "Integrated early warning",
      "Cross-scale evaluation",
      "Forecast skill"
    ],
    "takeaways": [
      "Examines forecast skill at multiple scales in an integrated early warning system.",
      "Uses the bloom forecasting system in northeastern Lake Champlain as its case study."
    ],
    "url": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:3fE2CSJIrl8C"
  },
  {
    "year": 2024,
    "type": "Abstract",
    "venue": "AGU Fall Meeting · H14E-07",
    "label": "Assessing integrated water forecasts",
    "title": "A Forecast Skill Evaluation Framework for Integrated Water Resource Models",
    figure: {"image": "water-skill.webp", "caption": "Observed and forecast responses are compared across water resource models. The curves are illustrative."},
    "summary": "Presents a framework for evaluating forecasts from integrated water resource models. Focuses on how to assess the skill of the resulting predictions.",
    "citations": 0,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:5nxA0vEk-isC",
    "keywords": [
      "Water resource models",
      "Forecast evaluation",
      "Skill assessment"
    ],
    "steps": [
      "Water resource models",
      "Forecast evaluation",
      "Skill assessment"
    ],
    "takeaways": [
      "Presents a framework for evaluating forecasts from integrated water resource models.",
      "Focuses on how to assess the skill of the resulting predictions."
    ],
    "url": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:5nxA0vEk-isC"
  },
  {
    "year": 2024,
    "type": "Abstract",
    "venue": "AGU Chapman Conference on Remote Sensing of the Water Cycle",
    "label": "Satellite observations for bloom forecast models",
    "title": "Using Remote Sensing Data to Train, Evaluate, and Adapt Harmful Algal Bloom Forecast Models",
    figure: {"image": "adapt-forecast.webp", "caption": "Satellite observations support a cycle of training, evaluating, and adapting bloom forecast models."},
    "summary": "Examines the use of remotely sensed observations to train bloom forecast models. Considers how those observations can also support evaluation and model adaptation.",
    "citations": 0,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:KlAtU1dfN6UC",
    "keywords": [
      "Remote sensing",
      "Model training",
      "Forecast evaluation"
    ],
    "steps": [
      "Remote sensing",
      "Model training",
      "Forecast evaluation"
    ],
    "takeaways": [
      "Examines the use of remotely sensed observations to train bloom forecast models.",
      "Considers how those observations can also support evaluation and model adaptation."
    ],
    "url": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:KlAtU1dfN6UC"
  },
  {
    "year": 2023,
    "type": "Abstract",
    "venue": "AGU Fall Meeting · H23AA-05",
    "label": "Multi-modal bloom prediction",
    "title": "Deep Learning Framework to Predict Harmful Algal Blooms by Leveraging Multi-Modal Data",
    figure: {"image": "bloom-fusion.webp", "caption": "A deep learning model brings multiple observation types together for bloom prediction."},
    "summary": "Presents a deep learning framework for harmful algal bloom prediction. Explores how multiple kinds of observations can contribute to a forecast.",
    "citations": 0,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:MXK_kJrjxJIC",
    "keywords": [
      "Multi-modal data",
      "Deep learning",
      "Bloom prediction"
    ],
    "steps": [
      "Multi-modal data",
      "Deep learning",
      "Bloom prediction"
    ],
    "takeaways": [
      "Presents a deep learning framework for harmful algal bloom prediction.",
      "Explores how multiple kinds of observations can contribute to a forecast."
    ],
    "url": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:MXK_kJrjxJIC"
  },
  {
    "year": 2023,
    "type": "Abstract",
    "venue": "AGU Fall Meeting · H52E-02",
    "label": "Hindcasting lake cyanobacteria blooms",
    "title": "An Integrated Process-based Modelling Approach for Forecasting Lake Cyanobacteria Blooms Development: A Hindcast Experiment",
    figure: {"image": "hindcast.webp", "caption": "A process-based lake model replays historical conditions to reconstruct bloom development."},
    "summary": "Uses an integrated process-based model to study lake cyanobacteria bloom development. Tests the forecasting approach through a hindcast experiment.",
    "citations": 0,
    "scholarUrl": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:0EnyYjriUFMC",
    "keywords": [
      "Historical conditions",
      "Process-based model",
      "Bloom hindcast"
    ],
    "steps": [
      "Historical conditions",
      "Process-based model",
      "Bloom hindcast"
    ],
    "takeaways": [
      "Uses an integrated process-based model to study lake cyanobacteria bloom development.",
      "Tests the forecasting approach through a hindcast experiment."
    ],
    "url": "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=SyKq5A4AAAAJ&citation_for_view=SyKq5A4AAAAJ:0EnyYjriUFMC"
  }
];
