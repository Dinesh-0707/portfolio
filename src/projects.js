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
    title: 'Retail Demand and Inventory Optimisation Engine',
    summary: 'How much stock should a retailer hold, and what does a forecasting error cost? Quantile forecasts feed an inventory simulator that turns forecast quality into stockouts and money.',
    about: 'A retailer with thousands of products must decide how much to hold and when to reorder. This project forecasts demand for every product and store with its uncertainty, turns that into replenishment rules for different service-level targets, and replays the rules in a simulator to compare excess stock against lost sales. It is built on the M5 (Walmart) data format, but the numbers come from a synthetic generator because the real M5 files cannot be redistributed. They show the method, not real-retailer performance.',
    kpis: [
      { value: '0.62', label: 'WAPE, LightGBM (0.86 seasonal naive)' },
      { value: '−16%', label: 'simulated cost vs seasonal naive' },
      { value: '+64%', label: 'cost if demand is 20% above forecast' },
    ],
    points: [
      'Builds features in DuckDB SQL for 400 product-store series, using only sales at least 28 days old, so a forecast window never sees its own results. Tests check this.',
      'Compares seasonal naive, a four-week seasonal average, ETS and LightGBM with quantile models over three rolling forecast windows, refitting each time. Scored with WAPE, RMSSE, pinball loss and interval coverage.',
      'Replays 84 out-of-sample days in an inventory simulator with weekly reordering, safety stock from each model\'s own uncertainty, lost sales, and holding, shortage and order costs.',
      'Finding: lowest error does not mean cheapest decisions. ETS beats the seasonal baselines on error yet is the most expensive to run at a 95% service target. At equal fill rate, the models\' costs are within about 7% of each other; much of LightGBM\'s saving comes from a better-calibrated safety-stock buffer.',
      'Stress-tests lead time and demand: an unforecast 20% demand jump raises cost by 64%, far more than variable lead times (15%). Hierarchical reconciliation did not help here, and the report says so.',
      'Ships a React dashboard on GitHub Pages whose simulator runs in the browser, checked against the Python one, plus a FastAPI service, 18 tests, CI and a model card.',
      'States the limits: synthetic data, sales treated as demand, assumed cost figures, and no causal price claims.',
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
    id: 'lending-decision-lab',
    title: 'Lending Decision Lab: Explainable Credit Risk',
    summary: 'Who is likely to struggle to repay, what happens if the approval threshold moves, and who gets wrongly declined? SQL features, calibrated models, a fairness audit and a live React demo.',
    about: 'A lender wants to estimate default risk, weigh margin against credit loss, and know whether the model treats groups unevenly. This research prototype uses the Kaggle Home Credit Default Risk data (about 307,000 labelled applications and their credit histories). It is not a lending system, and my recommendation is not to use the model for real decisions.',
    kpis: [
      { value: '0.78', label: 'test ROC-AUC' },
      { value: '0.77', label: 'logistic regression baseline' },
      { value: '16.6% vs 2.5%', label: 'repayers declined, under 30 vs 60+' },
    ],
    points: [
      'Builds one row per application with DuckDB SQL across the credit history tables, using only records dated before the application. Tests add future records and check that no feature changes.',
      'Compares baselines with LightGBM. The gain over logistic regression is small (ROC-AUC 0.781 against 0.769), and removing the three unexplained external scores drops it to 0.756.',
      'Checks that the probabilities are usable: mean predicted risk of 8.0% against 8.1% observed.',
      'Simulates lending policy. With assumed loss and margin figures, declining above 18% risk gives 9.6% more backtest profit than approving all, but the best threshold ranges from 6.5% to 40% as the assumptions change.',
      'Audits fairness: age and gender are not inputs, yet the other inputs still reveal them. Of four fixes tried, reweighing roughly halved the age gap; it still needs confirming on fresh data.',
      'Ships a React demo on GitHub Pages with an application form scored in the browser by a smaller model (ROC-AUC 0.746), plus a FastAPI service, a Streamlit dashboard and a model card.',
      'States the limits: the data has no application dates, so there is no out-of-time test, and only granted loans have outcomes.',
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
    id: 'product-growth-intelligence',
    title: 'Product Growth Intelligence: Retention and Decision Engine',
    summary: 'Which behaviours lead to long-term customer value? A dbt warehouse, validated models, a causal analysis and a React revenue retention dashboard.',
    about: 'A subscription software company is winning users but does not know what keeps them, or where to spend next. This project goes from raw events to a decision: which channels are worth it, which accounts are at risk, and whether an intervention pays for itself. The subscription data is synthetic, generated with known cause and effect so the methods can be checked against the truth; a separate analysis uses Google\'s public GA4 e-commerce sample.',
    kpis: [
      { value: '0.80', label: 'activation ROC-AUC' },
      { value: '+3.3 pts', label: 'retention in the simulated experiment' },
      { value: '7 of 589', label: 'signups worth the assisted setup' },
    ],
    points: [
      'Loads the data into PostgreSQL and models it with dbt, with data quality tests on the staging and mart layers.',
      'Compares each model with a simple baseline on later, unseen data. CatBoost beat logistic regression for activation (ROC-AUC 0.80 against 0.76) but not for churn (0.73 for both), and the report says so.',
      'Shows why correlation is not causation: report usage looks as if it protects against cancellation, even after statistical adjustment, but its true effect in the simulator is zero.',
      'Turns an uplift model into money: the assisted setup raises retention on average, yet covers its cost for only 7 of 589 recent signups, so the recommendation is to test a cheaper self-serve version.',
      'Serves predictions through a FastAPI service and shows the results in a React dashboard on GitHub Pages, with net revenue retention, account health and a decision simulator.',
      'Analyses 4.3M events from the GA4 sample separately, where channel revenue differences turned out too uncertain to pick a winner.',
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
    id: 'nyc-mobility-lakehouse',
    title: 'NYC Mobility Lakehouse: Cloud Data Platform',
    summary: 'New York subway, taxi and weather data through a PySpark, Delta Lake, dbt and Airflow lakehouse, tested end to end on real data.',
    about: 'How do New Yorkers split between the subway and taxis, and how much does the weather change that? A production-style lakehouse that ingests three public sources, processes them incrementally through Bronze, Silver and Gold layers, and serves the result to a live dashboard and a Power BI report. The whole pipeline runs in CI on a real month of data, January 2024: 2.2M subway rows and 2.96M taxi trips.',
    kpis: [
      { value: '5.1M', label: 'rows a month, end to end' },
      { value: '36,402', label: 'bad rows quarantined' },
      { value: '−4.9%', label: 'subway use in wet hours' },
    ],
    points: [
      'Ingests the MTA ridership API (paginated, with watermarks), the Open-Meteo weather API and monthly NYC TLC Parquet files streamed into S3. Landing paths come from the time window, so a retried run overwrites its own files instead of duplicating them.',
      'PySpark builds Bronze and Silver on Delta Lake incrementally: each run processes only new files, then MERGEs on natural keys, so re-running is harmless. Quality rules send bad rows to a quarantine table and fail the batch if more than 10% break.',
      'Real data exposed two problems I fixed. TLC changed its Parquet column types in 2024, which a single fixed schema could not read, so Bronze now conforms each file to one schema. And a Docker test showed that Airflow run IDs, which contain colons, broke Spark file paths.',
      'dbt models the Gold layer as a star schema (4 dimensions, 6 fact tables) with incremental merges, a 3-day window for late data and 40+ tests, including a reconciliation of Gold against Silver.',
      'Airflow orchestrates the run with retries and skips the Spark steps when no new data arrived. Terraform defines S3, IAM, Unity Catalog, a serverless SQL warehouse and budget alerts. OpenLineage records lineage, and a cost monitor tracks AWS and Databricks spend.',
      'GitHub Actions checks every change: unit and Spark tests, dbt, Terraform, the Power BI files, an end-to-end run on real data (Gold reconciles with Silver, re-runs change nothing, incremental loads work, replayed files create no duplicates) and a Docker test of the local Airflow setup.',
      'Finding: compared with a dry hour at the same time of day, wet hours had 4.9% fewer subway entries and 1.5% more taxi trips. The Power BI semantic model and report are stored as code and checked in CI.',
    ],
    stack: ['Python', 'PySpark', 'Delta Lake', 'Databricks', 'dbt', 'Apache Airflow', 'AWS S3', 'Terraform', 'Docker', 'GitHub Actions', 'Power BI', 'OpenLineage'],
    links: [
      { label: 'Live dashboard', href: 'nyc-mobility/', primary: true },
      { label: 'dbt docs and lineage', href: 'nyc-mobility/dbt-docs/' },
      { label: 'Code', href: 'https://github.com/Dinesh-0707/Cloud-Data-Engineering-platform' },
    ],
    image: {
      src: 'assets/img/nyc-mobility-dashboard.png', width: 1280, height: 1010,
      alt: 'Dashboard for January 2024: 92.9M subway entries, 2.93M taxi trips, 96.1% subway share, $27.42 average taxi fare and 50.2% of subway entries paid with OMNY. Daily subway entries dip every weekend while daily taxi trips stay near 100k. Wet hours had 1.5% more taxi trips and 4.9% fewer subway entries.',
      caption: 'The live dashboard, built from the pipeline\'s Gold layer (January 2024).',
    },
  },
  {
    id: 'mlops-churn',
    title: 'End-to-End MLOps Churn Platform',
    summary: 'A churn model taken from experiments to a tracked, tested, containerised API with drift monitoring and a retraining trigger.',
    about: 'A production-style machine learning system that predicts which subscription customers will cancel, and everything around the model: reproducible training, experiment tracking, a validated API, CI/CD, and monitoring that shows when the model needs retraining.',
    kpis: [
      { value: '0.83', label: 'test ROC-AUC' },
      { value: '0.69', label: 'AUC if never retrained' },
      { value: '0.80+', label: 'AUC with retrain policy' },
    ],
    points: [
      'Seeded training pipeline compares Logistic Regression, Random Forest and XGBoost with cross-validation, tracks every run in MLflow, and exports a versioned model bundle with a data hash.',
      'Incoming data is validated before scoring (schema, ranges, categories), and the FastAPI service rejects bad requests with clear errors. It runs in a slim, non-root Docker image, with the model trained inside the build.',
      'GitHub Actions runs lint, 25 automated tests, a training smoke test and the Docker build on every change.',
      'Simulated 12 weeks of drift. Drift on its own only raises a warning; retraining fires when ROC-AUC falls 0.05 below baseline, or drift is combined with early degradation. It triggered at week 6, when the never-retrained model was already 0.035 AUC down and later fell to 0.69, while the retrained model stayed above 0.80.',
      'A monitoring dashboard shows metrics, drift scores per feature, prediction distributions and the policy decision, with a week slider to replay the drift.',
    ],
    stack: ['Python', 'scikit-learn', 'XGBoost', 'MLflow', 'FastAPI', 'Docker', 'GitHub Actions', 'Evidently'],
    links: [
      { label: 'Live dashboard', href: 'https://churn-mlops-znk6.onrender.com/', primary: true },
      { label: 'Code', href: 'https://github.com/Dinesh-0707/Mlops' },
    ],
    image: {
      src: 'assets/img/mlops-drift.png', width: 1170, height: 910,
      alt: 'Two charts over 12 weeks. Top: ROC-AUC of a model that is never retrained falls from about 0.85 to 0.69, while a model retrained by the policy stays around 0.80 to 0.83. Bottom: share of drifted features rises from 0 to 67 percent.',
      caption: 'Drift simulation: the never-retrained model degrades while the policy-managed model recovers.',
    },
  },
  {
    id: 'stock',
    title: 'Stock Market Data Pipeline',
    summary: 'A daily stock-price batch pipeline with Airflow, Delta Lake and dbt, including a duplicate-data bug found and fixed.',
    about: 'A batch pipeline for daily stock prices, built to practise the tools data teams use: Airflow for scheduling, a Bronze/Silver/Gold layout, Delta Lake and dbt.',
    points: [
      'Five-task Airflow DAG in Docker: ingest, clean and validate, aggregate, merge into Delta Lake, then run dbt models and tests on DuckDB. A full run takes about 80 seconds.',
      'Found that 75% of the rows being read were duplicates from overlapping daily snapshots, which had made 93% of weekly return figures wrong. Fixed with run-date loads and Delta Lake MERGE.',
      '10 dbt data tests, including one row per stock per day, so the duplicate problem can\'t come back unnoticed.',
      'A separate demo app shows the reporting layer with a plain-English question box that turns questions into SQL.',
    ],
    stack: ['Python', 'Apache Airflow', 'dbt', 'Delta Lake', 'DuckDB', 'Docker'],
    links: [
      { label: 'Live demo', href: 'https://stock-nl-sql-demo-dwy26ueqy4gb3ybcbdohuk.streamlit.app/', primary: true },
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
    title: 'Microsoft: AI and Business Transformation Strategy',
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
    title: 'Ørsted: Energy Transition and Corporate Strategy',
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
      { label: 'Code', href: 'https://github.com/Dinesh-0707/unilever-market-entry' },
    ],
    image: {
      src: 'assets/img/unilever-entry.png', width: 1280, height: 720,
      alt: 'Slide titled "Start asset-light; keep acquisition for phase 2", with a bar chart of eight entry options. Organic launch and cross-border platform launch tie first at 4.05; greenfield manufacturing is last at 1.95.',
      caption: 'Entry-mode slide from the executive deck.',
    },
  },
  {
    id: 'amazon-operations-strategy',
    eyebrow: 'Strategy case study',
    stackLabel: 'Methods and tools',
    title: 'Amazon: Retail Operations and Supply Chain Strategy',
    summary: 'An operations report, executive deck and simulated business case on how Amazon can keep delivering faster without losing control of cost to serve.',
    about: 'How can Amazon keep scaling same-day and 30-minute delivery without giving back the cost-to-serve gains from regionalising its network? An independent operations consulting analysis from public sources, with Walmart, JD.com and Alibaba as context. Every claim is labelled as company fact, independent evidence, my analysis, my recommendation or a simulated figure. It was not commissioned by Amazon, and it uses no internal Amazon data.',
    kpis: [
      { value: '16%', label: 'of extra parcels a placement pilot must remove to break even (simulated)' },
      { value: '42%', label: 'of simulations in which the placement case still loses money' },
      { value: '3', label: 'gates the roadmap must pass, starting with a baseline' },
    ],
    points: [
      'Mapped one everyday-essentials order from inbound stock to return, marking which steps Amazon documents and which are my reconstruction.',
      'Scored 14 failure modes and tested the ranking by changing the scores. Stock placed in the wrong region or tier came first; only the top two held up.',
      'Compared eight options and built a seeded network simulation showing that denser demand supports more same-day sites.',
      'Built a business case for a hypothetical metro catchment, not for Amazon: placement is worth about $1.2m over five years on base assumptions and is far from certain.',
      'Recommended piloting better stock placement before adding sites, with a stop rule, a three-year roadmap, 12 KPIs, a risk register and four disruption scenarios.',
    ],
    stack: ['Operations strategy', 'Process mapping', 'Failure-mode analysis', 'Simulation', 'Business case', 'Competitive benchmarking', 'Python', 'Excel (openpyxl)', 'PowerPoint'],
    links: [
      { label: 'Read the report', href: 'amazon-operations-strategy/', primary: true },
      { label: 'Report (PDF)', href: 'amazon-operations-strategy/Amazon_Operations_Strategy_Report.pdf' },
      { label: 'Executive deck (PowerPoint)', href: 'amazon-operations-strategy/Amazon_Operations_Executive_Deck.pptx' },
      { label: 'Evidence workbook (Excel)', href: 'amazon-operations-strategy/Amazon_Operations_Evidence.xlsx' },
      { label: 'Code', href: 'https://github.com/Dinesh-0707/amazon-operations-strategy' },
    ],
    image: {
      src: 'assets/img/amazon-options.png', width: 1280, height: 720,
      alt: 'Table titled "Of eight options, placement and consolidation lead, narrowly". Eight options are scored on six criteria. Demand-based placement across tiers scores 3.60 and order consolidation 3.15; the other six score between 2.70 and 2.85.',
      caption: 'Options evaluation from the project.',
    },
  },
  {
    id: 'barclays-ai-risk-strategy',
    eyebrow: 'Strategy case study',
    stackLabel: 'Methods and tools',
    title: 'Barclays: Financial Services, Credit Risk and AI Strategy',
    summary: 'A strategy report, executive deck and evidence workbook on how Barclays can use AI to cut cost without weakening credit decisions, customer outcomes or model control.',
    about: 'How can Barclays use AI and digital transformation to strengthen customer experience, credit risk management and efficiency while keeping lending responsible, compliant and trusted? An independent consulting analysis from public sources, benchmarked against Lloyds, NatWest and HSBC. Claims are labelled as company fact, external evidence, my analysis, my recommendation or an illustration. It was not commissioned by Barclays, uses no internal Barclays data or models, and is not investment advice.',
    kpis: [
      { value: '57.1%', label: 'Barclays cost:income, nine months to September 2026, against 46.4% to 49.3% at Lloyds, NatWest and HSBC' },
      { value: '55.1%', label: '2028 ratio if income grows 3% a year instead of 5%, with GBP 2bn of savings (illustrative)' },
      { value: '3', label: 'gates the plan must pass before AI goes further into lending' },
    ],
    points: [
      'Found that the investment bank does not explain the cost gap: removing it only moves the group ratio from 57.1% to 56.6%.',
      'Assessed credit risk from published disclosures, including a simple stress test of card and current account lending. It is an illustration, not a Barclays model.',
      'Scored eight AI uses. Customer service and document processing lead; automated lending decisions come last.',
      'Compared four strategic options. The result was not clear-cut, so I recommended efficiency first and credit support only as each gate is passed.',
      'Set out an AI governance framework that separates legal requirements from good practice, with a two-year roadmap and 12 KPIs with triggers.',
    ],
    stack: ['Banking strategy', 'Credit risk', 'AI governance', 'PESTLE', "Porter's Five Forces", 'Competitive benchmarking', 'Scenario analysis', 'Python', 'Excel (openpyxl)', 'PowerPoint'],
    links: [
      { label: 'Read the report', href: 'barclays-ai-risk-strategy/', primary: true },
      { label: 'Report (PDF)', href: 'barclays-ai-risk-strategy/Barclays_Strategy_Report.pdf' },
      { label: 'Executive deck (PDF)', href: 'barclays-ai-risk-strategy/Barclays_Strategy_Executive_Deck.pdf' },
      { label: 'Executive deck (PowerPoint)', href: 'barclays-ai-risk-strategy/Barclays_Strategy_Executive_Deck.pptx' },
      { label: 'Evidence workbook (Excel)', href: 'barclays-ai-risk-strategy/Barclays_Strategy_Evidence.xlsx' },
      { label: 'Related: Lending Decision Lab (not Barclays data)', href: 'https://dinesh-0707.github.io/credit-risk-platform/' },
    ],
    image: {
      src: 'assets/img/barclays-options.png', width: 1280, height: 720,
      alt: 'Slide titled "Commit to efficiency; add credit support only as gates are passed". Four options are scored under four weightings. Efficiency first and controlled credit and customer intelligence are close; efficiency first ranks first in 84% of random weightings.',
      caption: 'Options slide from the executive deck.',
    },
  },
];
