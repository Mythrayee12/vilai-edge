export interface SpecItem {
  feature: string;
  basic: string;
  advanced: string;
  status: 'Confirmed' | 'Requires Commercial Confirmation';
  notes?: string;
}

export const SPEC_COMPARISON: SpecItem[] = [
  {
    feature: 'Autonomous Movement & Navigation',
    basic: 'Aisle patrol with obstacle avoidance',
    advanced: 'Enhanced aisle navigation & patrol coverage',
    status: 'Requires Commercial Confirmation',
    notes: 'Exact chassis & navigation differences between tiers to be confirmed by engineering'
  },
  {
    feature: 'Onboard Camera System',
    basic: 'High-definition inspection camera',
    advanced: 'Multi-angle / enhanced resolution camera module',
    status: 'Requires Commercial Confirmation',
    notes: 'Camera sensor resolution and lens specs pending hardware confirmation'
  },
  {
    feature: 'Environmental Sensors',
    basic: 'Digital Temperature & Relative Humidity sensors',
    advanced: 'Digital Temperature & Relative Humidity sensors',
    status: 'Confirmed',
    notes: 'Continuous ambient climate monitoring for heat stress & ventilation checks'
  },
  {
    feature: 'Offline Edge AI Processing',
    basic: '"Chicken Gate" frame filter + AI anomaly detection',
    advanced: '"Chicken Gate" frame filter + advanced classification models',
    status: 'Confirmed',
    notes: 'Processes frames locally on rover before cloud sync'
  },
  {
    feature: 'Alerts & Dashboard Push',
    basic: 'Location-aware alerts with photo evidence & timestamp',
    advanced: 'Location-aware alerts with photo evidence & timestamp',
    status: 'Confirmed',
    notes: 'Pushed to farmer dashboard when anomalies are flagged'
  },
  {
    feature: 'Deployment & Setup',
    basic: 'Standard on-farm rover deployment & aisle calibration',
    advanced: 'Standard on-farm rover deployment & aisle calibration',
    status: 'Confirmed',
    notes: 'One-time initial deployment service'
  },
  {
    feature: 'Monitoring & Analytics Subscription',
    basic: 'Eligible for platform subscription (₹2,499 – ₹8,299)',
    advanced: 'Eligible for platform subscription (₹2,499 – ₹8,299)',
    status: 'Requires Commercial Confirmation',
    notes: 'Billing frequency (monthly/per batch/annual) to be confirmed'
  },
  {
    feature: 'Technical Support & Maintenance',
    basic: 'Standard support & firmware servicing',
    advanced: 'Priority support & maintenance package options',
    status: 'Requires Commercial Confirmation',
    notes: 'SLA tiers and replacement warranties subject to commercial finalisation'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Autonomous Patrol',
    subtitle: 'Aisle Movement & Obstacle Avoidance',
    description: 'The rover traverses long, narrow cage aisles autonomously, maintaining steady patrol across designated farm sheds without requiring manual pushing or guidance.',
    badge: 'Hardware & Navigation'
  },
  {
    step: '02',
    title: 'Camera Capture',
    subtitle: 'Continuous Visual Stream',
    description: 'An onboard optical camera records birds and cage conditions as the rover steadily moves, generating an uninterrupted screening stream across tiers.',
    badge: 'Vision Sensor'
  },
  {
    step: '03',
    title: 'Chicken Gate Filter',
    subtitle: 'Irrelevant Frame Pruning',
    description: 'An intelligent filtering layer ("Chicken Gate") discards non-bird, blurry, or empty frames before heavy inference, drastically saving compute and bandwidth.',
    badge: 'Edge Pre-processing'
  },
  {
    step: '04',
    title: 'Edge AI Classification',
    subtitle: 'Offline Edge Pipeline',
    description: 'Screens bird postures and conditions for suspected abnormalities alongside temperature and humidity readings, executing directly on the offline edge pipeline.',
    badge: 'On-Device AI'
  },
  {
    step: '05',
    title: 'Dashboard Evidence Alert',
    subtitle: 'Photo + Timestamp + Location',
    description: 'Farmers receive an actionable alert containing photographic evidence, exact aisle/cage coordinate, and environmental readings on their live dashboard.',
    badge: 'Actionable Intelligence'
  }
];

export const PROBLEMS_SOLVED = [
  {
    title: 'Manual & Periodic Inspection Bottleneck',
    problem: 'Workers must walk kilometres along narrow cage aisles in high-heat sheds, leading to worker fatigue and sporadic, incomplete checks.',
    solution: 'Continuous autonomous aisle traversal that frees farm staff and maintains consistent patrol cadence.',
    metric: 'Hundreds of metres of aisles covered automatically'
  },
  {
    title: 'Early Abnormalities Easily Missed',
    problem: 'In multi-tier commercial layer batteries, birds on upper or lower tiers are hard to inspect thoroughly during hurried walks.',
    solution: 'Consistent multi-tier optical inspection capturing close-up frames at eye and tier level.',
    metric: 'Uniform tier-by-tier inspection'
  },
  {
    title: 'Delayed Awareness & Compounding Losses',
    problem: 'Early symptoms of heat stress, water nipple failures, or lethargy often go undetected until bird mortality escalates.',
    solution: 'Immediate location-aware alerts with thermal and humidity context, prompting rapid caretaker checks.',
    metric: 'Early flag before conditions peak'
  },
  {
    title: 'Financial Exposure from Extreme Heat',
    problem: 'Extreme summer temperatures can spike mortality from 3–4% to 10–20%, risking ₹2–3+ Lakhs per batch in a 10,000-bird layer house.',
    solution: 'Combined climate telemetry and visual anomaly alerts provide fast operational awareness when cooling is needed.',
    metric: '₹3,00,000+ risk exposure mitigated by timely action'
  }
];

export const TARGET_SEGMENTS = [
  {
    name: 'Large-Scale Commercial Layer Farms',
    description: 'Operations managing 50,000 to 500,000+ birds where manual walking across dozens of sheds is labour-intensive and prone to observation blind spots.',
    highlights: ['High cage density', 'Multi-tier batteries', 'Continuous batch cycles']
  },
  {
    name: 'Poultry Integrators & Farm Networks',
    description: 'Corporate and cooperative integrator networks requiring standardised digital monitoring, audit trails, and consistent operational visibility across franchisee sheds.',
    highlights: ['Multi-site overview', 'Standardised risk data', 'Auditable evidence']
  },
  {
    name: 'High-Density Poultry Operations',
    description: 'Farms located in regions with high seasonal ambient heat stress (e.g. South India layer belts) requiring vigilant environmental and bird health screening.',
    highlights: ['Heat stress risk zones', 'Microclimate monitoring', 'Rapid escalation']
  },
  {
    name: 'Modernising Commercial Tier-2 Farms',
    description: 'Forward-looking farm owners investing in automation to modernise cage management and reduce dependence on scarce farm labour.',
    highlights: ['Labour dependency reduction', 'Modern farm management', 'Traceable logs']
  }
];

export const MARKET_STATS = {
  nationalImprovedLayers: '439 Million',
  nationalPeriod: '2024–25 Nationwide',
  regions: [
    { name: 'Andhra Pradesh', share: '21.4%', birds: '93.7M' },
    { name: 'Tamil Nadu', share: '20.4%', birds: '87.5M' },
    { name: 'Telangana', share: '12.2%', birds: '53.6M' },
    { name: 'Rest of India', share: '45.9%', birds: '202.3M' }
  ]
};

export const FAQ_DATA = [
  {
    question: 'What is Feather Vision and how does it work?',
    answer: 'Feather Vision is an AI-powered autonomous poultry monitoring rover built by Vilai Edge. It patrols poultry cage aisles, captures video frames of birds, filters out non-bird frames using a "Chicken Gate" edge filter, and analyzes visual and environmental data (temperature and humidity) to flag suspected abnormalities and environmental stress. Alerts with photo evidence, timestamp, and location are delivered to the farmer dashboard.'
  },
  {
    question: 'Does Feather Vision definitively diagnose diseases?',
    answer: 'No. Feather Vision is an automated screening and risk-awareness tool, not a veterinary diagnostic device. It identifies visual indicators of suspected abnormalities, bird lethargy, and climate extremes (heat/humidity) to alert farm managers for timely physical verification. It does not provide definitive medical diagnoses or guarantee mortality prevention.'
  },
  {
    question: 'What is the difference between Feather Vision Basic and Advanced?',
    answer: 'Feather Vision Basic is priced at ₹50,000 and provides core autonomous aisle patrolling, camera capture, temperature and humidity sensors, and offline edge alert pipeline. Feather Vision Advanced is priced at ₹80,000. Detailed hardware variations (such as camera resolutions, battery capacity, or extended analytics models) are currently undergoing commercial confirmation and will be published once engineering sign-offs are complete.'
  },
  {
    question: 'Does the rover require continuous high-speed internet in the poultry shed?',
    answer: 'No. Feather Vision features an offline edge processing architecture. The "Chicken Gate" frame filtration and initial AI screening execute locally on the rover hardware. When network connectivity (Wi-Fi or local gateway) is available, compressed alert packets with image evidence and telemetry are transmitted to the dashboard.'
  },
  {
    question: 'What sensors are onboard the rover?',
    answer: 'Feather Vision is equipped with an onboard digital camera system for bird observation, precision temperature and relative humidity sensors for microclimate tracking, and obstacle detection sensors for autonomous aisle traversal.'
  },
  {
    question: 'How does the subscription pricing work?',
    answer: 'Monitoring and analytics services are offered in the range of ₹2,499 to ₹8,299 depending on farm scale, shed count, and analytics scope. The specific billing period (e.g. monthly, per batch, or annual) is currently under commercial confirmation and will be tailored to customer farm setups.'
  },
  {
    question: 'What services does Vilai Edge provide alongside the rover?',
    answer: 'Vilai Edge provides three service pillars: 1) Rover Deployment (hardware provisioning and farm aisle calibration), 2) Monitoring & Analytics (dashboard, alerts, and model updates), and 3) Maintenance & Technical Support (routine servicing, hardware repairs, and technical assistance).'
  },
  {
    question: 'Can I configure Feather Vision for custom shed dimensions?',
    answer: 'Yes! While an automated pricing calculator will be released once manufacturing specifications are finalised, our team currently reviews individual farm parameters (number of sheds, bird count, aisle width, cage tiers, and length) through direct consultations. Use the "Configure Feather Vision" section or contact form to share your farm layout.'
  }
];
