// All project content lives here. To add a project, add one object to this list:
// it appears as a card in the Projects section and gets its own page at #/project/<id>.
//
//   id        short url-safe name, used in the page address
//   title     shown on the card and as the page heading
//   summary   one or two lines for the card
//   about     the longer introduction on the project page
//   kpis      optional headline numbers: [{ value, label }]
//   points    what you did, one bullet per item
//   stack     tools used
//   links     [{ label, href, primary? }]  (primary = highlighted button)
//   image     optional: { src, width, height, alt, caption }

export const PROJECTS = [
  {
    id: 'retail-demand-inventory',
    title: 'Retail Demand & Inventory Optimisation',
    summary: 'How much stock should a retailer hold? Probabilistic forecasts feed an inventory simulator. On synthetic data, LightGBM cut simulated cost 16% against seasonal naive.',
    about: 'Business problem: a retailer with thousands of products must decide how much to hold and when to reorder. Too much ties up stock; too little loses sales. The data is synthetic, in the M5 (Walmart) format, so the results show the method, not real retailer performance.',
    kpis: [
      { value: '0.62', label: 'WAPE, LightGBM (0.86 seasonal naive)' },
      { value: '−16%', label: 'simulated cost vs seasonal naive' },
      { value: '+64%', label: 'cost if demand is 20% above forecast' },
    ],
    points: [
      'Approach: DuckDB SQL features; seasonal baselines, ETS and LightGBM quantile models compared over three rolling forecast windows; an inventory simulator turns each forecast into orders, lost sales and cost.',
      'Finding (synthetic data): LightGBM had 28% lower WAPE and 16% lower simulated cost than seasonal naive. At equal fill rate the models are within about 7%, so much of the saving comes from a better-calibrated safety stock.',
      'Limits: sales are treated as demand and costs are assumed. No real saving has been measured.',
    ],
    stack: ['Python', 'SQL', 'DuckDB', 'LightGBM', 'statsmodels', 'FastAPI', 'React', 'GitHub Actions'],
    links: [
      { label: 'Live dashboard', href: 'https://dinesh-0707.github.io/retail-demand-inventory-optimisation/', primary: true },
      { label: 'Code', href: 'https://github.com/Dinesh-0707/retail-demand-inventory-optimisation' },
      { label: 'Business report', href: 'https://github.com/Dinesh-0707/retail-demand-inventory-optimisation/blob/main/docs/business_report.md' },
    ],
    image: {
      src: 'assets/img/retail-demand-dashboard.jpg', width: 800, height: 631,
      alt: 'Scenarios tab of the dashboard: total cost against service-level target for six forecasting models, cost against achieved fill rate, and a table splitting holding, lost-sales and order costs at a 95% target.',
      caption: 'The live dashboard (synthetic data).',
    },
  },
  {
    id: 'nyc-mobility-lakehouse',
    title: 'NYC Mobility Lakehouse',
    summary: 'How do New Yorkers split between subway and taxi, and how does weather move it? An incremental PySpark, Delta Lake, dbt and Airflow lakehouse, tested end to end on real data.',
    about: 'Business problem: answering how subway and taxi use shift with the weather needs three public sources, with different formats and publishing schedules, to be loaded, checked and joined repeatedly. The data is real (January 2024: 2.2M subway rows and 2.96M taxi trips).',
    kpis: [
      { value: '5.1M', label: 'rows a month, end to end' },
      { value: '36,402', label: 'bad rows quarantined' },
      { value: '−4.9%', label: 'subway use in wet hours' },
    ],
    points: [
      'Approach: incremental Bronze, Silver and Gold layers with PySpark and Delta Lake, quality rules with quarantine, a dbt star schema, Airflow orchestration and a Power BI model stored as code.',
      'Finding: compared with a dry hour at the same time of day, wet hours had 4.9% fewer subway entries and 1.5% more taxi trips. GitHub Actions runs the pipeline end to end on real data.',
      'Limits: designed for AWS S3 and Databricks, with Terraform included, but it runs locally and in CI. No live cloud deployment is shown. One month of data.',
    ],
    stack: ['Python', 'PySpark', 'Delta Lake', 'Databricks (target)', 'dbt', 'Apache Airflow', 'AWS S3 (target)', 'Terraform', 'Docker', 'GitHub Actions', 'Power BI', 'OpenLineage'],
    links: [
      { label: 'Live dashboard', href: 'nyc-mobility/', primary: true },
      { label: 'dbt docs and lineage', href: 'nyc-mobility/dbt-docs/' },
      { label: 'Code', href: 'https://github.com/Dinesh-0707/nyc-mobility-lakehouse' },
    ],
    image: {
      src: 'assets/img/nyc-mobility-dashboard.png', width: 1280, height: 1010,
      alt: 'Dashboard for January 2024: 92.9M subway entries, 2.93M taxi trips, 96.1% subway share, $27.42 average taxi fare and 50.2% of subway entries paid with OMNY. Daily subway entries dip every weekend while daily taxi trips stay near 100k. Wet hours had 1.5% more taxi trips and 4.9% fewer subway entries.',
      caption: 'The live dashboard, built from the pipeline\'s Gold layer (January 2024).',
    },
  },
  {
    id: 'lending-decision-lab',
    title: 'Credit Risk Platform',
    summary: 'Who is likely to struggle to repay, and who gets wrongly declined? Calibrated models with a test ROC-AUC of 0.78, a fairness audit and a policy simulator. A research prototype.',
    about: 'Business problem: a lender must weigh margin against credit loss and know whether a model treats groups unevenly. This research prototype (the Lending Decision Lab) uses public Kaggle Home Credit data. It is not a lending system, and my recommendation is not to use the model for real decisions.',
    kpis: [
      { value: '0.78', label: 'test ROC-AUC' },
      { value: '0.77', label: 'logistic regression baseline' },
      { value: '16.6% vs 2.5%', label: 'repayers declined, under 30 vs 60+' },
    ],
    points: [
      'Approach: DuckDB SQL features with as-of filters, logistic regression and LightGBM, probability calibration, SHAP explanations, fairness checks and an approval-threshold simulator.',
      'Finding: test ROC-AUC 0.781 against 0.769 for logistic regression. Repayers under 30 would be declined far more often than those 60 and over (16.6% against 2.5%).',
      'Limits: the profit comparison rests on assumed loss and margin figures, there is no out-of-time test, and only granted loans have outcomes.',
    ],
    stack: ['Python', 'SQL', 'DuckDB', 'scikit-learn', 'LightGBM', 'SHAP', 'FastAPI', 'Streamlit', 'React', 'GitHub Actions'],
    links: [
      { label: 'Live demo', href: 'https://dinesh-0707.github.io/credit-risk-platform/', primary: true },
      { label: 'Code', href: 'https://github.com/Dinesh-0707/credit-risk-platform' },
      { label: 'Technical report', href: 'https://github.com/Dinesh-0707/credit-risk-platform/blob/main/docs/technical_report.md' },
    ],
    image: {
      src: 'assets/img/lending-decision-lab.png', width: 1280, height: 1010,
      alt: 'Lending Decision Lab: a loan application form beside a gauge showing the estimated probability of default and a simulated approve, review or decline decision.',
      caption: 'The live demo: a research prototype, not a lending system.',
    },
  },
  {
    id: 'mlops-churn',
    title: 'Customer Churn MLOps',
    summary: 'Which customers may cancel, and when should the model be retrained? Tracked training, a containerised API and drift monitoring, on synthetic data.',
    about: 'Business problem: a churn model degrades as prices and behaviour change, often unnoticed. This project covers training, serving, monitoring and the retraining decision. All data is synthetic.',
    kpis: [
      { value: '0.83', label: 'test ROC-AUC' },
      { value: '0.69', label: 'AUC if never retrained' },
      { value: '0.80+', label: 'AUC with retrain policy' },
    ],
    points: [
      'Approach: Logistic Regression, Random Forest and XGBoost compared and tracked in MLflow; a validated FastAPI service in Docker; drift and performance monitoring with a retraining policy.',
      'Finding (simulation): retraining fired in week 6. The retrained model held ROC-AUC 0.80 to 0.83 over 12 weeks while the never-retrained one fell to 0.69.',
      'Limits: XGBoost was not meaningfully better than logistic regression, and no retained revenue has been measured.',
    ],
    stack: ['Python', 'scikit-learn', 'XGBoost', 'MLflow', 'FastAPI', 'Docker', 'GitHub Actions', 'Evidently'],
    links: [
      { label: 'Live dashboard', href: 'https://churn-mlops-znk6.onrender.com/', primary: true },
      { label: 'Code', href: 'https://github.com/Dinesh-0707/customer-churn-mlops' },
    ],
    image: {
      src: 'assets/img/mlops-drift.png', width: 1170, height: 910,
      alt: 'Two charts over 12 weeks. Top: ROC-AUC of a model that is never retrained falls from about 0.85 to 0.69, while a model retrained by the policy stays around 0.80 to 0.83. Bottom: share of drifted features rises from 0 to 67 percent.',
      caption: 'Drift simulation: the never-retrained model degrades while the policy-managed model recovers.',
    },
  },
  {
    id: 'product-growth-intelligence',
    title: 'Product Growth Intelligence',
    summary: 'Which behaviours lead to long-term customer value? A dbt warehouse, predictive and causal analysis and a decision dashboard, on synthetic subscription data.',
    about: 'Business problem: a subscription software company is winning users but does not know what keeps them or where to spend next. The subscription data is synthetic, with known cause and effect; a separate analysis uses Google\'s public GA4 sample.',
    kpis: [
      { value: '0.80', label: 'activation ROC-AUC' },
      { value: '+3.3 pts', label: 'retention in the simulated experiment' },
      { value: '7 of 589', label: 'signups worth the assisted setup' },
    ],
    points: [
      'Approach: PostgreSQL and dbt warehouse, CatBoost compared with simple baselines on later data, causal and uplift analysis, FastAPI and a React dashboard.',
      'Finding (simulated): report usage looks protective but has no true effect. The assisted setup raises retention by 3.3 points on average, yet covers its cost for only 7 of 589 recent signups.',
      'Limits: none of the subscription results are evidence about a real business.',
    ],
    stack: ['Python', 'SQL', 'PostgreSQL', 'dbt', 'CatBoost', 'FastAPI', 'React', 'Docker'],
    links: [
      { label: 'Live dashboard', href: 'https://dinesh-0707.github.io/product-growth-intelligence/', primary: true },
      { label: 'Code', href: 'https://github.com/Dinesh-0707/product-growth-intelligence' },
    ],
    image: {
      src: 'assets/img/growth-dashboard.png', width: 1280, height: 1010,
      alt: 'Revenue retention dashboard: net revenue retention 100.2%, churn rate 3.8%, $151K expansion revenue and $135K churned revenue in the latest month, with twelve-month trends, expansion by type and company size, and a revenue breakdown.',
      caption: 'The live dashboard (synthetic data).',
    },
  },
  {
    id: 'emotion-speaker-verification',
    title: 'Emotion & Speaker Verification',
    summary: 'Does emotion make voice verification less reliable? A cross-corpus study of three speaker models: in ECAPA-TDNN, emotion mismatch raised error from 4.9% to 8.8% and from 9.4% to 13.4%.',
    about: 'Research problem: voice comparisons rarely involve two recordings made in the same emotional state. This independent research builds on my MSc dissertation. It has not been peer reviewed, uses acted speech and is not a forensic tool.',
    kpis: [
      { value: '4.9% → 8.8%', label: 'equal error rate under mismatch, RAVDESS' },
      { value: '9.4% → 13.4%', label: 'equal error rate under mismatch, CREMA-D' },
    ],
    points: [
      'Approach: ECAPA-TDNN, x-vector and WavLM embeddings on two acted corpora, with speaker-level bootstrap intervals, acoustic analysis and calibration.',
      'Finding: the mismatch effect was significant for all three models. Simple pitch and effort cues statistically account for about a quarter to a half of it.',
      'Limits: acted, studio-quality, short recordings; calibration learned on one corpus transferred poorly to the other.',
    ],
    stack: ['Python', 'PyTorch', 'ECAPA-TDNN', 'WavLM', 'React'],
    links: [
      { label: 'Live demo', href: 'https://dinesh-0707.github.io/emotion-speaker-verification/', primary: true },
      { label: 'Code', href: 'https://github.com/Dinesh-0707/emotion-speaker-verification' },
      { label: 'Paper (PDF)', href: 'research/Navaneethan_Emotional_Mismatch_Speaker_Verification.pdf' },
    ],
    image: {
      src: 'assets/img/emotion-speaker-verification.png', width: 1280, height: 640,
      alt: 'Title card: Emotion & Speaker Verification, speech processing and AI research, with a waveform graphic.',
    },
  },
  {
    id: 'stock',
    title: 'Stock Market Data Pipeline',
    summary: 'A daily stock-price batch pipeline with Airflow, Delta Lake and dbt that runs locally.',
    about: 'A batch pipeline for daily stock prices, built to practise the tools data teams use: Airflow for scheduling, a Bronze/Silver/Gold layout, Delta Lake and dbt.',
    points: [
      'Five-task Airflow DAG in Docker: ingest, clean and validate, aggregate, merge into Delta Lake, then run dbt models and tests on DuckDB.',
      'Run-date loads and Delta Lake MERGE keep one row per stock per day when daily snapshots overlap.',
      '8 dbt data tests, including one row per stock per day.',
      'A separate demo turns plain-English questions into SQL with rules, over a saved data snapshot.',
    ],
    stack: ['Python', 'Apache Airflow', 'dbt', 'Delta Lake', 'DuckDB', 'Docker'],
    links: [
      { label: 'NL-to-SQL demo', href: 'https://stock-nl-sql-demo-dwy26ueqy4gb3ybcbdohuk.streamlit.app/', primary: true },
      { label: 'Code', href: 'https://github.com/Dinesh-0707/stock-data-pipeline' },
    ],
  },
];

// Strategy and consulting case studies: shown in their own section (#strategy), kept apart
// from the technical projects above. Same fields as PROJECTS, plus:
//   eyebrow   label above the title on the case-study page
//   stackLabel heading for the tools list
export const STRATEGY = [
  {
    id: 'microsoft-ai-strategy',
    eyebrow: 'Strategy case study',
    stackLabel: 'Methods and tools',
    title: 'Microsoft AI Strategy Analysis',
    summary: 'An evidence-based strategy report and executive deck on how Microsoft can turn its AI spending into lasting advantage, benchmarked against AWS and Google Cloud.',
    about: 'How can Microsoft get the most long-term value from AI while keeping its competitive advantage, customer trust and responsible governance? An outside-in consulting analysis built from 63 public sources: company filings, regulator decisions and independent evaluations. Every figure traces to an evidence workbook, and every claim is labelled as company fact, independent evidence, my analysis, my recommendation or an illustrative scenario. It is an independent portfolio analysis, not commissioned by Microsoft.',
    kpis: [
      { value: '≈6.7%', label: 'of 450m+ M365 seats with paid Copilot' },
      { value: '2.7%', label: 'time saved in the randomised UK trial' },
      { value: '90%', label: 'of random weightings rank the chosen option first' },
    ],
    points: [
      'Built an evidence workbook of 128 facts from 63 sources, each with its source, date, exact claim and verification status. Ratios are live Excel formulas, and a Python check recomputes every one and every number quoted in the report (420 automated checks).',
      'Gave each framework one job: PESTLE for regulatory and macro shifts (EU DMA, CMA, AI Act, energy), Five Forces for industry profitability, VRIO for which assets are truly hard to copy, and SWOT only as a synthesis.',
      'Benchmarked Microsoft against AWS and Google Cloud on five dimensions, keeping verified facts separate from my assessment. Microsoft leads only on enterprise distribution, the same bundle regulators are now targeting.',
      'Compared four UK government evaluations of Microsoft 365 Copilot: measured time savings fall from 5.9% to 2.7% of the working week as the method gets more rigorous, and none could show value for money.',
      'Scored five strategic options against seven weighted criteria, three taken directly from the evidence. Tested the ranking with five weight sets, 10,000 random weightings and score stress tests.',
      'Recommended an open, measured work platform: value measurement built into the product, third-party models and agents on equal terms, and pricing moved from bundles to consumption and outcomes. Includes a 5-year roadmap, 14 KPIs and a risk register. Targets and revenue figures are illustrative scenarios, not forecasts.',
    ],
    stack: ['Strategy analysis', 'PESTLE', "Porter's Five Forces", 'VRIO', 'Competitive benchmarking', 'Python', 'Excel (openpyxl)', 'matplotlib', 'PowerPoint'],
    links: [
      { label: 'Read the report', href: 'microsoft-ai-strategy/', primary: true },
      { label: 'Report (PDF)', href: 'microsoft-ai-strategy/Microsoft_AI_Strategy_Report.pdf' },
      { label: 'Executive deck (PDF)', href: 'microsoft-ai-strategy/Microsoft_AI_Strategy_Executive_Deck.pdf' },
      { label: 'Evidence workbook (Excel)', href: 'microsoft-ai-strategy/Microsoft_AI_Strategy_Evidence.xlsx' },
      { label: 'Code', href: 'https://github.com/Dinesh-0707/microsoft-ai-strategy' },
    ],
    image: {
      src: 'assets/img/msft-ai-options.png', width: 1280, height: 720,
      alt: 'Slide titled "Of five options, an open, measured work platform ranks first under every weighting tested". A table scores five options on seven criteria. Open, measured work platform scores 3.95 and ranks first in 90% of random weightings; vertical outcome solutions 3.30; model and silicon self-sufficiency 2.45; infrastructure scale-first 2.40; bundle-led status quo 2.35.',
      caption: 'Options evaluation slide from the executive deck.',
    },
  },
  {
    id: 'orsted-energy-transition',
    eyebrow: 'Strategy case study',
    stackLabel: 'Methods and tools',
    title: 'Ørsted Energy Transition Analysis',
    summary: 'A strategy report, executive deck and investment model on where Ørsted should put its money once its current offshore wind projects finish.',
    about: 'Ørsted has repaired its finances, but its building programme ends around 2027/28 and new auction wins take years to earn. Where, how and at what return should it invest next? An independent consulting analysis from public sources, benchmarked against RWE, SSE and Iberdrola. Every claim is labelled as company fact, independent evidence, my analysis, my recommendation or an illustrative scenario. It was not commissioned by Ørsted, and it is not investment advice.',
    kpis: [
      { value: '6.5%', label: 'illustrative return on a generic new UK wind farm, below the official 7.3% minimum' },
      { value: '2.7 GW', label: 'Ørsted could fund alone in 2028–30; double with a half-share partner (illustrative)' },
      { value: '5', label: 'tests every new project should pass' },
    ],
    points: [
      'Found that the balance sheet is no longer the problem. The harder question is growth and returns after 2027, when auctions alone cannot fill the gap.',
      'Built an investment model in Excel with live formulas: project returns under 14 cases, funding capacity and growth scenarios. Automated checks recompute every result.',
      'Benchmarked Ørsted against RWE, SSE and Iberdrola. Ørsted leads on building skill but trails on funding and spread of earnings.',
      'Scored five strategic options under six weight sets and 10,000 random weightings. My starting favourite, selective building, came second.',
      'Recommended running the existing fleet better first and building selectively second, with five tests for new projects, a five-year roadmap, KPIs and a risk register.',
    ],
    stack: ['Corporate strategy', 'PESTLE', "Porter's Five Forces", 'Investment modelling', 'Scenario analysis', 'Competitive benchmarking', 'Python', 'Excel (openpyxl)', 'PowerPoint'],
    links: [
      { label: 'Read the report', href: 'orsted-energy-transition/', primary: true },
      { label: 'Report (PDF)', href: 'orsted-energy-transition/Orsted_Strategy_Report.pdf' },
      { label: 'Executive deck (PDF)', href: 'orsted-energy-transition/Orsted_Strategy_Executive_Deck.pdf' },
      { label: 'Evidence workbook (Excel)', href: 'orsted-energy-transition/Orsted_Strategy_Evidence.xlsx' },
      { label: 'Code', href: 'https://github.com/Dinesh-0707/orsted-energy-transition' },
    ],
    image: {
      src: 'assets/img/orsted-options.png', width: 1280, height: 720,
      alt: 'Table scoring five options on seven criteria. Operate and return scores 3.80 and ranks first in 68% of random weightings; selective build and partner 3.55; US onshore and storage 3.05; auction-led regrowth 2.60; integrated-utility diversification 2.35.',
      caption: 'How the five strategic options scored.',
    },
  },
  {
    id: 'unilever-market-entry',
    eyebrow: 'Strategy case study',
    stackLabel: 'Methods and tools',
    title: 'Unilever: International Market Entry and Growth Strategy',
    summary: 'A strategy report, executive deck and scoring workbook on where Unilever should launch premium skin care, and how to enter.',
    about: 'Which international market should Unilever prioritise for premium, science-led skin care, and how should it enter? An independent consulting analysis from public sources: nine markets screened on IMF data, three scored on competition, regulation, trade barriers and distribution, then eight entry options compared. The answer is Vietnam, entering asset-light, by a narrow margin that the report states openly. It was not commissioned by Unilever, and it is not investment advice.',
    kpis: [
      { value: '50.8', label: 'Vietnam combined score, against 49.3 for Brazil and 47.9 for Saudi Arabia' },
      { value: '48.6%', label: 'of score perturbations still rank Vietnam first' },
      { value: '≈24%', label: 'marketing spend at which a marketplace launch stops making money (illustrative)' },
    ],
    points: [
      'Screened nine markets with a two-stage weighted matrix in Excel with live formulas. Brazil led on macro data alone; Vietnam moved ahead once competition, regulation, trade and distribution were scored.',
      'Tested how far the result can be trusted: all 531,441 one-point changes to the qualitative scores. The lead is real but narrow, so the recommendation also rests on strategic fit.',
      'Compared eight entry options against seven weighted criteria. The two asset-light routes tie; acquisition is kept as a gated second phase.',
      'Built an illustrative unit-economics model showing that marketplace fees and marketing spend leave little margin, which shapes the pricing and channel plan.',
      'Set out a three-phase roadmap with gates, KPIs and a risk register. Every figure is tagged as fact, third-party estimate, my calculation, assumption, judgement or unverified.',
    ],
    stack: ['Market-entry strategy', 'PESTLE', 'Weighted scoring', 'Sensitivity analysis', 'Unit economics', 'Competitive benchmarking', 'Python', 'Excel (openpyxl)', 'matplotlib', 'PowerPoint'],
    links: [
      { label: 'Read the report', href: 'unilever-market-entry/', primary: true },
      { label: 'Report (PDF)', href: 'unilever-market-entry/Unilever_Market_Entry_Report.pdf' },
      { label: 'Executive deck (PowerPoint)', href: 'unilever-market-entry/Unilever_Market_Entry_Executive_Deck.pptx' },
      { label: 'Evidence workbook (Excel)', href: 'unilever-market-entry/Unilever_Market_Entry_Evidence.xlsx' },
    ],
    image: {
      src: 'assets/img/unilever-entry.png', width: 1280, height: 720,
      alt: 'Slide titled "Start asset-light; keep acquisition for phase 2", with a bar chart of eight entry options. Organic launch and cross-border platform launch tie first at 4.05; greenfield manufacturing is last at 1.95.',
      caption: 'Entry-mode slide from the executive deck.',
    },
  },
];
