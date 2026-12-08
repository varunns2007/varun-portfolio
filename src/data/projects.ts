export type ProjectId = 'sentinel' | 'smartwastegrid' | 'canopix' | 'lensguard'

export interface ProjectMetric {
  label: string
  value: string
  context: string
}

export interface ArchitectureStage {
  name: string
  detail: string
}

export interface ProjectMedia {
  src: string
  alt: string
  caption: string
  type: 'screenshot' | 'diagram' | 'hardware-photo'
}

export interface ProjectData {
  id: ProjectId
  number: string
  name: string
  alternateName?: string
  subtitle: string
  category: string
  status: string
  repoUrl: string
  repoName: string
  demoRoute: string
  caseStudyRoute: string
  accentPrimary: string
  accentSecondary: string
  accentBadgeClass: string
  overview: string
  cardSummary: string
  problem: string
  motivation: string
  solution: string
  innovation: string
  features: string[]
  techStack: string[]
  architecture: ArchitectureStage[]
  engineeringDecisions: Array<{ title: string; rationale: string }>
  limitations: string[]
  futureImprovements: string[]
  verifiedMetrics: ProjectMetric[]
  verificationNotes: string[]
  media: ProjectMedia[]
  /**
   * Editable individual contributions field. Keep null/empty until explicitly confirmed by the owner.
   */
  contributions: string[] | null
}

export const PROJECTS: ProjectData[] = [
  {
    id: 'sentinel',
    number: '01',
    name: 'Project Sentinel',
    alternateName: 'SentinelLoop',
    subtitle: 'AI-Powered Self-Healing Cloud Operations System',
    category: 'Artificial Intelligence · Cloud Computing · DevOps · Autonomous Systems',
    status: 'Completed Hackathon Project',
    repoUrl: 'https://github.com/varunns2007/Trivora',
    repoName: 'varunns2007/Trivora',
    demoRoute: '/projects/sentinel/demo',
    caseStudyRoute: '/projects/sentinel',
    accentPrimary: '#8B5CF6',
    accentSecondary: '#3B82F6',
    accentBadgeClass: 'text-[#A78BFA] border-[#8B5CF6]/30 bg-[#8B5CF6]/10',
    cardSummary:
      'Intelligent infrastructure monitoring, automated diagnosis and authorized service recovery through memory-adaptive AI workflows.',
    overview:
      'Project Sentinel (implemented as SentinelLoop in the Trivora repository) is an AI-powered cloud monitoring and self-healing operations system designed to detect abnormal microservice behavior, investigate probable root causes across telemetry and memory, and execute policy-authorized recovery actions.',
    problem:
      'Traditional cloud monitoring systems identify and report infrastructure problems, but administrators often must manually correlate cascading dependency failures, inspect logs, and execute recovery steps under high MTTR pressure.',
    motivation:
      'Move beyond passive dashboard alerting toward an auditable, closed-loop operations workflow where deterministic safety policies govern every AI-assisted recovery decision.',
    solution:
      'An end-to-end operations controller monitoring a three-tier microservice stack (Gateway → Orders → Inventory), combining hierarchical operational memory (L1 TTLCache → L2 Cosine Similarity → L3 SQLite), ML anomaly/RCA models, Gemini diagnostics, deterministic SafetyPolicy gates, and post-recovery verification.',
    innovation:
      'Recovery-verified hierarchical operational memory with adaptive model routing: known incidents resolve deterministically from verified memory without redundant LLM calls, while rollbacks pause for token-authenticated human approval.',
    features: [
      'Continuous CPU, memory, latency, RPS, and error-rate telemetry normalization across Gateway, Orders, and Inventory',
      'Dependency-aware cascading failure correlation and SHA-256 incident fingerprinting',
      'Hierarchical operational memory: L1 TTLCache, L2 cosine similarity matching, and L3 SQLite WAL persistence with negative memory',
      'Dual ML specialists (Isolation Forest anomaly detector & Random Forest RCA classifier) served via standalone Cloud ML API with local fallback',
      'Gemini LLM root-cause diagnostics with EvidenceValidator and Adaption knowledge context',
      'Deterministic SafetyPolicy governing action allowlists, per-service async locks, cooldowns, and token-gated rollback approvals',
      'Independent post-recovery verification requiring 6/6 healthy /work probes with p95 ≤ 400 ms and Verify-or-Pivot escalation',
      'React + TypeScript + Recharts + React Flow operations console with incident timelines and benchmark analytics',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Recharts',
      'Python',
      'FastAPI',
      'Scikit-learn',
      'Docker',
      'SQLite',
      'Gemini API',
    ],
    architecture: [
      { name: 'Telemetry Collection', detail: '2s polling across Gateway, Orders, and Inventory' },
      { name: 'Anomaly Detection', detail: '30s rolling baselines & Isolation Forest scoring' },
      { name: 'Root Cause Investigation', detail: 'L1/L2/L3 memory check, RF RCA & Gemini' },
      { name: 'Recovery Decision', detail: 'EvidenceValidator & runbook action mapping' },
      { name: 'Authorization', detail: 'SafetyPolicy allowlists & human approval gate' },
      { name: 'Corrective Action', detail: 'Idempotent container restart or v2→v1 rollback' },
      { name: 'Verification', detail: '10s grace + 6/6 live /work probes (p95 ≤ 400ms)' },
      { name: 'Incident History', detail: 'SQLite audit log & Verify-or-Pivot memory update' },
    ],
    engineeringDecisions: [
      {
        title: 'Deterministic SafetyPolicy Outside the AI Loop',
        rationale:
          'LLMs and classifiers only propose plans; an independent Python policy engine enforces service allowlists, cooldowns, max 2 attempts per incident, and mandatory human approval for rollbacks.',
      },
      {
        title: 'Memory-First Routing Before LLM Invocation',
        rationale:
          'Checking L1 cache and L2 similarity avoids repeated external LLM latency and quota exhaustion on recurring faults while preserving auditability.',
      },
      {
        title: 'Cloud ML Service with Automatic Local Fallback',
        rationale:
          'Deploying scikit-learn models on a standalone FastAPI service (Render) keeps the controller lightweight while a 5s timeout triggers seamless in-process fallback.',
      },
    ],
    limitations: [
      'Single-worker uvicorn design (--workers 1) required because L1 TTLCache and per-service asyncio locks live in process memory.',
      'Standard Docker bridge containers lack blkio disk_stress and tc/netem packet_loss counters, scoping live Docker ML evaluation to 5 measurable fault classes.',
      'External LLM calls are bounded by free-tier daily quotas; when exhausted, the persistent circuit breaker routes safely to deterministic specialists.',
      'AWS EC2 deployment script (scripts/deploy_ec2.sh) is provided in the repo, whereas verified cloud ML hosting ran on Render free tier rather than an active EC2 production cluster.',
    ],
    futureImprovements: [
      'Distribute L1 cache and per-service locks via Redis for multi-worker controller scaling.',
      'Instrument eBPF/cAdvisor telemetry for block I/O and packet-level network fault classification.',
      'Integrate Kubernetes/ECS horizontal replica scaling inside SafetyPolicy once replica orchestration is attached.',
    ],
    verifiedMetrics: [
      { label: 'Isolation Forest (RCAEval)', value: '0.9482 F1', context: 'Held-out anomaly detection test split' },
      { label: 'Random Forest RCA', value: '0.9829 F1', context: 'Macro-F1 at 0.8053 abstention coverage' },
      { label: 'Cloud ML Inference', value: '859 / 859', context: 'Continuous telemetry calls, 0 fallbacks (362.31 ms avg)' },
      { label: 'Automated Tests', value: '40 Passed', context: 'Unit, integration & ASGI E2E pytest suite' },
    ],
    verificationNotes: [
      'Repository uses the project name SentinelLoop under varunns2007/Trivora; the portfolio maps this to Project Sentinel as requested.',
      'Repository includes AWS EC2 deployment scripts alongside verified Render Cloud ML hosting; live AWS EC2 production hosting is not claimed.',
      'No dashboard screenshot PNGs were committed in the repository, so an interactive infrastructure topology illustration is used.',
    ],
    media: [],
    contributions: null,
  },
  {
    id: 'smartwastegrid',
    number: '02',
    name: 'SmartWasteGrid',
    subtitle: 'AI & Quantum-Driven Smart Waste Logistics Platform',
    category: 'Computer Vision · Artificial Intelligence · IoT · Optimization',
    status: 'Completed Hardware & Software Project',
    repoUrl: 'https://github.com/varunns2007/SmartWasteGrid',
    repoName: 'varunns2007/SmartWasteGrid',
    demoRoute: '/projects/smartwastegrid/demo',
    caseStudyRoute: '/projects/smartwastegrid',
    accentPrimary: '#34D399',
    accentSecondary: '#22D3EE',
    accentBadgeClass: 'text-[#34D399] border-[#34D399]/30 bg-[#34D399]/10',
    cardSummary:
      'Computer vision waste classification, smart-bin telemetry modeling, and multi-objective collection routing optimization.',
    overview:
      'SmartWasteGrid is an intelligent waste-management platform combining Ultralytics YOLO computer vision, 10-second conveyor batch aggregation, environmental energy/carbon analytics, and mathematical plant-allocation routing.',
    problem:
      'Conventional municipal waste handling relies on manual sorting, fixed collection schedules that miss overflowing bins, and suboptimal routing between transfer points and processing facilities.',
    motivation:
      'Unify automated visual waste characterization with capacity-constrained routing optimization so municipal operators can prioritize high-fill zones and energy recovery.',
    solution:
      'Combines an Ultralytics YOLO11s/YOLOv8 computer vision pipeline (classifying wet, dry, and recyclable streams and computing 3x3 sector density grids) with a FastAPI + MySQL backend, environmental analytics (WQI, LHV, kWh potential, CO2e offset), and Mixed-Integer Linear Programming (MILP) + OSRM road-network routing.',
    innovation:
      'Bridges frame-level YOLO object detection into 10-second operational waste batches with calorific value estimation and plant capacity-aware route allocation.',
    features: [
      'Ultralytics YOLO11s 3-class conveyor detection (wet, dry, recyclable) and YOLOv8 3x3 sector grid analysis',
      '10-second operational batch aggregation computing moisture, calorific value (LHV), kWh potential, and carbon offset',
      'Simulated & configurable smart-bin telemetry (fill-level thresholds, GPS coordinates, moisture, and tilt/battery fields)',
      'Capacity-constrained waste-to-plant allocation maximizing Adjusted Waste Value Score (AWVS) via SciPy MILP',
      'OSRM road-route geometry fetching with Haversine distance fallback',
      'Dual-stack web interface (Flask grid prototype + FastAPI backend with MySQL persistence)',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'Flask',
      'YOLO',
      'OpenCV',
      'SciPy',
      'React',
      'MySQL',
      'Leaflet.js',
      'QUBO',
    ],
    architecture: [
      { name: 'Waste Input', detail: 'Conveyor camera feed & smart-bin telemetry streams' },
      { name: 'Computer Vision', detail: 'Ultralytics YOLO11s / YOLOv8 frame inference' },
      { name: 'Classification', detail: 'Wet, dry & recyclable stream aggregation (10s batches)' },
      { name: 'Smart-Bin Telemetry', detail: 'Fill-level %, GPS coordinates & weight metrics' },
      { name: 'Collection Scheduling', detail: 'Threshold filtering & environmental AWVS scoring' },
      { name: 'Route Optimization', detail: 'Capacity-constrained MILP solver + OSRM routing' },
      { name: 'Dashboard', detail: 'Batch analytics, carbon offset & dispatch view' },
    ],
    engineeringDecisions: [
      {
        title: '3-Class Dataset Remapping for Conveyor Reliability',
        rationale:
          'Remapped multi-source waste datasets into 3 operational streams (wet, dry, recyclable) to improve training stability on a 4 GB VRAM RTX 2050 GPU.',
      },
      {
        title: 'Classical MILP Solver Backing the Dual-Mode Optimization API',
        rationale:
          'While the platform models QUBO/QAOA formulations conceptually via the /api/optimize/{batch_id} route, the committed optimizer uses deterministic SciPy MILP to guarantee feasible plant capacity allocations without requiring live quantum hardware.',
      },
      {
        title: 'OSRM Routing with Haversine Fallback',
        rationale:
          'Queries real road geometry from OSRM with a 3-second timeout and falls back gracefully to great-circle distance if offline.',
      },
    ],
    limitations: [
      'Trained YOLO11s model weights evaluate 3 classes (wet, dry, recyclable); hazardous and e-waste categories described in higher-level concepts are not part of the trained 3-class weight file.',
      'The committed backend/quantum/optimizer.py runs Classical MILP (scipy.optimize.milp) as the execution engine; Qiskit QAOA runs are not executed on quantum hardware.',
      'IoT bin telemetry (ultrasonic/IR/GPS/ESP32) is modeled through backend/simulator.py and schemas rather than committed microcontroller firmware in this repository.',
    ],
    futureImprovements: [
      'Expand labeled dataset to separate hazardous and e-waste classes with dedicated validation splits.',
      'Benchmark Qiskit QAOA/simulated annealing against SciPy MILP on larger multi-depot VRP instances.',
      'Deploy MQTT/HTTP ingestion firmware on ESP32 nodes for live bin telemetry.',
    ],
    verifiedMetrics: [
      { label: 'YOLO11s Validation mAP50', value: '0.7409', context: 'Model evaluation metric (best epoch 156, 3-class dataset)' },
      { label: 'YOLO11s Precision / Recall', value: '0.806 / 0.680', context: 'Model evaluation at final epoch 157 (mAP50-95: 0.5768)' },
      { label: 'Fine-Tuned Run mAP50', value: '0.7142', context: '25-epoch fine-tune evaluation (Precision 0.7118, Recall 0.7107)' },
      { label: 'Batch Aggregation Window', value: '10s', context: 'Conveyor detection window for AWVS & energy estimation' },
    ],
    verificationNotes: [
      'Displayed mAP50 metrics are verified directly from runs/SmartWasteGrid_YOLO11s/results.csv and SmartWasteGrid_YOLO11s_FT/results.csv as model validation scores, not end-to-end system accuracy.',
      'No quantum advantage or live quantum hardware execution is claimed; optimization runs via classical SciPy MILP in the repository.',
      'Verified repository output image (output_prediction.jpg) and training curve chart (results.png) are included.',
    ],
    media: [
      {
        src: '/images/projects/smartwastegrid-yolo.jpg',
        alt: 'SmartWasteGrid YOLO bounding box detection with 3x3 sector density grid overlay',
        caption: 'Verified YOLO detection output with 3x3 sector density grid (output_prediction.jpg).',
        type: 'screenshot',
      },
      {
        src: '/images/projects/smartwastegrid-metrics.png',
        alt: 'SmartWasteGrid YOLO11s 157-epoch training and validation loss and mAP curves',
        caption: 'Verified YOLO11s training & validation curves across 157 epochs (results.png).',
        type: 'diagram',
      },
    ],
    contributions: null,
  },
  {
    id: 'canopix',
    number: '03',
    name: 'CANOPIX',
    alternateName: 'PUSHPA',
    subtitle: 'Autonomous Forest Intelligence & Anti-Deforestation Defense System',
    category: 'Multi-Agent AI · Geospatial Intelligence · Computer Vision · Satellite Analytics',
    status: 'Completed Project',
    repoUrl: 'https://github.com/varunns2007/CANOPIX',
    repoName: 'varunns2007/CANOPIX',
    demoRoute: '/projects/canopix/demo',
    caseStudyRoute: '/projects/canopix',
    accentPrimary: '#14B8A6',
    accentSecondary: '#34D399',
    accentBadgeClass: 'text-[#2DD4BF] border-[#14B8A6]/30 bg-[#14B8A6]/10',
    cardSummary:
      'Copernicus Sentinel-2 NDVI change detection, GeoJSON clearing polygon extraction, explainable risk scoring, and 3D canopy visualization.',
    overview:
      'CANOPIX (titled PUSHPA in the repository) is a forest surveillance and geospatial intelligence platform that processes Sentinel-2 Earth Observation imagery to surface vegetation-loss polygons, correlate nearby timber transport telemetry, and compute explainable investigation risk scores.',
    problem:
      'Conventional forest monitoring relies on infrequent manual patrols and delayed inspections, making it difficult to detect localized canopy clearing or prioritize suspicious timber transport quickly.',
    motivation:
      'Provide forest monitoring teams with transparent, evidence-backed spatial prioritization while strictly avoiding automated legal determinations.',
    solution:
      'A FastAPI + React + Leaflet + Three.js platform ingesting Sentinel-2 B04 (Red) and B08 (NIR) spectral bands, applying SCL cloud/shadow masking, extracting contiguous GeoJSON clearing polygons at 10 m resolution, checking timber transport permits, and ranking alerts via a 6-factor explainable Risk Engine (0–100).',
    innovation:
      'Fuses bi-temporal 10 m satellite NDVI deltas with 3D Three.js canopy terrain views, 12-layer GIS overlays, and deterministic multi-factor risk breakdowns to assist field verification.',
    features: [
      'Copernicus Sentinel-2 Level-2A pipeline using B04 Red (~665 nm) and B08 NIR (~842 nm) bands with SCL cloud/shadow filtering',
      'Bi-temporal NDVI calculation and 4-tier canopy density classification (Non-vegetation, Sparse, Moderate, Dense)',
      'Contiguous vegetation-loss GeoJSON polygon extraction with hectare area calculations and geographic centroids at 10 m resolution',
      'Explainable Investigation Risk Engine (0–100) weighting change severity (30%), density loss (20%), permit status (20%), route anomaly (15%), historical corridor (10%), and spatial proximity (5%)',
      '12-layer Leaflet GIS command interface with split before/after comparison slider and timber permit registry verification',
      'Three.js / WebGL 3D terrain elevation & heatmap density visualization for clearing depression inspection',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'Sentinel-2',
      'NumPy',
      'SciPy',
      'Rasterio',
      'Shapely',
      'OpenCV',
      'React',
      'TypeScript',
      'Three.js',
    ],
    architecture: [
      { name: 'Satellite Imagery', detail: 'Sentinel-2 Level-2A B04/B08 ingestion & synthetic demo bands' },
      { name: 'Cloud Filtering', detail: 'Scene Classification Layer (SCL) cloud & shadow mask' },
      { name: 'NDVI Change Analysis', detail: 'Bi-temporal (B08 − B04) / (B08 + B04) raster delta' },
      { name: 'Vegetation-Loss Detection', detail: 'Density tier transitions & clearing thresholds' },
      { name: 'Geospatial Polygons', detail: 'Contiguous GeoJSON polygons, hectares & centroids (10m)' },
      { name: 'Risk & Corridor Analysis', detail: 'Permit checks, vehicle telemetry & 0–100 risk engine' },
      { name: 'Alert Visualization', detail: '12-layer GIS map, 3D canopy terrain & officer panel' },
    ],
    engineeringDecisions: [
      {
        title: 'Explainable Weighted Risk Engine Over Black-Box Scoring',
        rationale:
          'Every 0–100 alert outputs explicit per-factor contributions (e.g., +30 change severity, +20 missing permit) so officers can audit why an AOI was flagged.',
      },
      {
        title: 'Explicit Ethical & Legal Framing Boundary',
        rationale:
          'System alerts are strictly labeled "Potential Illegal Logging / Suspicious Forest Change / Investigation Required" — never automated declarations of illegality.',
      },
      {
        title: 'Synthetic Band Fallback for Offline Reproducibility',
        rationale:
          'When Copernicus API credentials are absent, SIMULATION_MODE generates deterministic synthetic B04/B08 rasters so the full GIS and 3D pipeline can be tested.',
      },
    ],
    limitations: [
      'Committed backend runs deterministic Python/FastAPI REST endpoints with simulated vehicle telemetry rather than an active LangGraph dependency or live SSE stream.',
      'Dijkstra >=3-minute interception routing and Western Ghats / Anamalai / Nilgiris operational scenarios represent extended domain architecture; live law-enforcement integration is not implemented.',
      'Satellite detections identify canopy loss only and cannot autonomously distinguish authorized land management from illegal clearing without field verification.',
    ],
    futureImprovements: [
      'Connect live Copernicus Data Space Ecosystem OAuth credentials for scheduled regional Sentinel-2 sweeps.',
      'Integrate SAR (Sentinel-1) radar backscatter to preserve visibility during heavy monsoon cloud cover.',
      'Add persistent PostGIS spatial indexing for multi-year deforestation trend queries.',
    ],
    verifiedMetrics: [
      { label: 'Spatial Resolution', value: '10 m', context: 'Sentinel-2 B04 (665 nm) & B08 (842 nm) bands' },
      { label: 'Risk Model Factors', value: '6 Weighted', context: 'Explainable 0–100 Investigation Risk Engine' },
      { label: 'GIS Map Layers', value: '12 Layers', context: 'Toggleable Leaflet overlays + split comparison' },
      { label: 'Demo Incident Workflow', value: '10-Step', context: 'End-to-end sample polygon CHG_POLY_001 (2.73 ha)' },
    ],
    verificationNotes: [
      'Repository README titles the app PUSHPA inside varunns2007/CANOPIX; both names refer to the same codebase.',
      'The committed requirements.txt does not include langgraph or sse-starlette; the verified repo uses FastAPI REST endpoints, NumPy/Rasterio/Shapely/OpenCV, Leaflet, and Three.js.',
      'Simulated satellite demo data (SIMULATION_MODE) is used when Copernicus API keys are not configured.',
    ],
    media: [],
    contributions: null,
  },
  {
    id: 'lensguard',
    number: '04',
    name: 'LensGuard',
    alternateName: 'CleanCheck',
    subtitle: 'Smart Contact Lens Hygiene & Wear-Time Monitoring System',
    category: 'Healthcare IoT · Mobile Development · Embedded Systems',
    status: 'Completed Hardware & Software Project',
    repoUrl: 'https://github.com/varunns2007/LensGuard',
    repoName: 'varunns2007/LensGuard',
    demoRoute: '/projects/lensguard/demo',
    caseStudyRoute: '/projects/lensguard',
    accentPrimary: '#FB7185',
    accentSecondary: '#22D3EE',
    accentBadgeClass: 'text-[#FB7185] border-[#FB7185]/30 bg-[#FB7185]/10',
    cardSummary:
      'ESP32-connected smart contact lens case with IR open/close sensing, turbidity monitoring, vibration cleaning, and a Flutter BLE app.',
    overview:
      'LensGuard (also referenced as CleanCheck) pairs an ESP32-based smart contact lens case prototype with a glassmorphic Flutter mobile companion app over Bluetooth Low Energy to automate wear-time tracking, case-open reminders, solution turbidity checks, and timed micro-vibration cleaning cycles.',
    problem:
      'Consistent contact lens care requires tracking daily wear duration, closing the case promptly, monitoring solution condition, and performing regular cleaning and replacement routines—tasks users often forget or skip.',
    motivation:
      'Remove manual logging friction by sensing case state directly on the hardware and delivering timely, low-friction reminders through a companion mobile app.',
    solution:
      'An ESP32 BLE GATT server reading an IR optical sensor (GPIO 13) and analog turbidity sensor (GPIO 34) while driving a vibration motor (GPIO 5) and buzzer (GPIO 27), paired with a Flutter + Riverpod companion app featuring a decoupled BleService abstraction and MockBleSimulator.',
    innovation:
      'Clean hardware-abstraction boundary (`parseIncomingData` + `BleService`) lets the entire wear-timer state machine, cleaning countdown, and notification workflow run identically under Mock BLE simulation or live ESP32 hardware.',
    features: [
      'ESP32 BLE GATT server (LensGuard-ESP32) streaming Case:OPEN/CLOSED and analog Turbidity telemetry every 2 seconds',
      'IR optical sensor detection for automatic wear-duration start/stop without manual user logging',
      '2-minute "Forgot to Close" hardware buzzer warning when the lens case remains open',
      '30-second BLE-triggered micro-vibration cleaning cycle (START_CLEANING) with buzzer completion alert',
      'Flutter glassmorphic mobile UI built with flutter_riverpod, fl_chart trends, shared_preferences history, and local notifications',
      'Built-in MockBleSimulator emitting scripted open → wear → close → clean cycles for hardware-free testing',
    ],
    techStack: [
      'Flutter',
      'Dart',
      'ESP32',
      'BLE',
      'C++',
      'IR Sensors',
    ],
    architecture: [
      { name: 'Lens Case Sensors', detail: 'IR optical open/close (GPIO 13) & Turbidity (GPIO 34)' },
      { name: 'ESP32 Firmware', detail: 'Arduino BLE server (FFE0/FFE1) & 2s telemetry loop' },
      { name: 'BLE Communication', detail: 'Bidirectional notify stream + START_CLEANING command' },
      { name: 'Flutter Application', detail: 'Riverpod providers, BleService & pure line parser' },
      { name: 'Wear-Time Tracking', detail: 'Automatic stopwatch, local persistence & fl_chart logs' },
      { name: 'Reminders & Care', detail: 'Max-wear alerts, 2m open alarm & 30s vibration cycle' },
    ],
    engineeringDecisions: [
      {
        title: 'Decoupled BleService Interface with MockBleSimulator',
        rationale:
          'UI providers consume a uniform LensCaseTelemetry stream so Flutter features can be verified without physical ESP32 hardware attached.',
      },
      {
        title: 'Hardware-Level Open-Case Safety Timeout',
        rationale:
          'Running the 2-minute forgot-to-close buzzer timer directly on the ESP32 ensures alerts still fire even if the phone disconnects.',
      },
      {
        title: 'Pure Telemetry Line Parser',
        rationale:
          'Isolating parseIncomingData(line, previousTelemetry) enables deterministic state updates across both simulated and real flutter_blue_plus streams.',
      },
    ],
    limitations: [
      'Committed Flutter app currently defaults to MockBleSimulator in service_providers.dart; real flutter_blue_plus binding is prepared as a commented integration path.',
      'App persists history and settings via shared_preferences and uses flutter_riverpod (rather than SQLite and Provider mentioned in earlier drafts).',
      'Committed ESP32 firmware implements IR, Turbidity, Vibration Motor, and Active Buzzer; RGB LED countdown, pH, conductivity, Hall-effect, and UV-C sterilization are not implemented in hardware code.txt.',
      'Not a clinically validated medical device; assisted vibration and turbidity sensing do not guarantee disinfection or infection prevention.',
    ],
    futureImprovements: [
      'Enable the live flutter_blue_plus BleServiceImpl binding and run on-device integration tests with the ESP32 prototype.',
      'Add unit tests for parseIncomingData and TimerService plus custom Lottie animation assets.',
      'Design a compact 3D-printed dual-chamber enclosure housing the ESP32-C3, LiPo battery, and sealed sensor wells.',
    ],
    verifiedMetrics: [
      { label: 'BLE Telemetry Interval', value: '2.0 s', context: 'Verified in ESP32 firmware loop() & MockBleSimulator' },
      { label: 'Cleaning Cycle', value: '30 s', context: 'Timed micro-vibration motor actuation + 1s buzzer alert' },
      { label: 'Open-Case Alarm', value: '120 s', context: 'Hardware buzzer warning if case left open > 2 minutes' },
      { label: 'Prototype Status', value: 'Breadboard + App', context: 'Verified hardware photo & full Flutter codebase' },
    ],
    verificationNotes: [
      'Verified real breadboard prototype photograph (Source code/Image/image.png) and system diagram (SYSTEM ARCHI.png) from the LensGuard repo.',
      'Confirmed Flutter uses flutter_riverpod + shared_preferences and ESP32 firmware includes IR, turbidity, vibration motor, and buzzer.',
      'Does not claim clinical sterilization efficacy or infection prevention.',
    ],
    media: [
      {
        src: '/images/projects/lensguard-hardware.png',
        alt: 'LensGuard breadboard hardware prototype showing ESP32, IR sensor, turbidity sensor, vibration motor, and buzzer',
        caption: 'Verified ESP32 breadboard prototype with IR, turbidity, vibration motor & buzzer (Image/image.png).',
        type: 'hardware-photo',
      },
      {
        src: '/images/projects/lensguard-architecture.png',
        alt: 'LensGuard hardware and BLE mobile application system architecture diagram',
        caption: 'System architecture diagram from the LensGuard repository (SYSTEM ARCHI.png).',
        type: 'diagram',
      },
    ],
    contributions: null,
  },
]

export function getProjectById(id: string | undefined): ProjectData | undefined {
  return PROJECTS.find((p) => p.id === id)
}
