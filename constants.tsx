import { Project, Experience, Skill } from './types';

export interface FAQItem {
  question: string;
  answer: string;
}

// Helper to get project images from folders
const getProjectImages = (folderName: string): string[] => {
  // Support up to 10 images per project
  // Add images 1.jpg through 10.jpg in each folder (or any image format: .png, .jpg, .jpeg, .webp)
  return [
    `/images/${folderName}/1.jpg`,
    `/images/${folderName}/2.jpg`,
    `/images/${folderName}/3.jpg`,
    `/images/${folderName}/4.jpg`,
    `/images/${folderName}/5.jpg`,
    `/images/${folderName}/6.jpg`,
    `/images/${folderName}/7.jpg`,
    `/images/${folderName}/8.jpg`,
    `/images/${folderName}/9.jpg`,
    `/images/${folderName}/10.jpg`,
  ];
};

// Helper to get project videos from folders
const getProjectVideos = (folderName: string): string[] => {
  // Support up to 10 videos per project named 1.mp4 through 10.mp4
  return [
    `/videos/${folderName}/1.mp4`,
    `/videos/${folderName}/2.mp4`,
    `/videos/${folderName}/3.mp4`,
    `/videos/${folderName}/4.mp4`,
    `/videos/${folderName}/5.mp4`,
    `/videos/${folderName}/6.mp4`,
    `/videos/${folderName}/7.mp4`,
    `/videos/${folderName}/8.mp4`,
    `/videos/${folderName}/9.mp4`,
    `/videos/${folderName}/10.mp4`,
  ].filter((path) => path !== '');
};

export const PROJECTS: Project[] = [
  {
    id: 'adrar-wastewater-schneider',
    title: 'Wastewater Treatment Plant Programming Using Schneider M580 in Adrar, Algeria',
    category: 'Process Control',
    description:
      'Designed and programmed a redundant Schneider M580 PLC architecture for a large-scale wastewater treatment plant in Adrar.',
    technologies: ['Schneider M580 PLC', 'Control Expert', 'Modbus TCP', 'Hot-Standby', 'remote I/O integration'],
    images: getProjectImages('adrar-wastewater-schneider-m580'),
    localVideos: getProjectVideos('adrar-wastewater-schneider-m580'),
    challenges: [
      'Implementing the logic for pre-treatment processes due to differences in equipment control logic.', 'Managing multiple pumps in duty/standby configurations required implementing runtime-based rotation so that operating hours were distributed evenly and no single pump was continuously prioritized.','Oxygen Control & PID Regulation.','Designing reliable communication and parameter mapping between the PLC, HMI, VFDs, sensors, and remote I/O while handling scaling, data types, and equipment feedback.'
    ],
    outcome:
      'Delivered a stable, redundant automation system ensuring continuous wastewater treatment for the Adrar region.',
    results: [
      'Implemented redundant M580 hot-standby architecture with Modbus TCP I/O.',
      'Validated high-availability sequences for filtration, pumping, and dosing.',
      'Achieved stable continuous operation during commissioning.'
    ],
    timeline: [
      { date: '2025-09', title: 'Specification & Architecture', description: 'Defined redundant M580 hot-standby architecture and network I/O layout.' },
      { date: '2025-10', title: 'Configuration & Programming', description: 'Implemented Control Expert programs, redundancy handover logic, and Modbus TCP integration.' },
      { date: '2026-07', title: 'Commissioning phase 1', description: 'Field commissioning, acceptance tests, for the first phase.' },
      { date: '2026-09', title: 'Commissioning phase 2 ', description: 'Field commissioning, acceptance tests, and operator training for the second phase.' }
    ],
    lessons: [
      'Plan for failure modes early and simulate handover scenarios in the lab.',
      'Understand the process before writing the code.',
      'Real-world processes are rarely as simple as the functional description.',
      'Runtime balancing, duty/standby management, fault detection, and recovery are not secondary features. They directly affect the availability and lifetime of the physical equipment.'
    ],
    artifacts: [
      { label: 'Technical Report (PDF)', url: '/artifacts/5-m580-report.pdf' },
      { label: 'Control Logic Snippets', url: '/artifacts/5-m580-code.txt' }
    ]
  },

  {
    id: 'beniharoune-dam-controllogix',
    title: 'Beniharoune\'s Dam System Upgrade Using Allen-Bradley ControlLogix L73',
    category: 'Industrial Automation',
    description:
      'Developed PLC control logic for a water hammer arrestor system at the Beni Haroun dam to protect high-capacity pipelines.',
    technologies: ['Studio 5000', 'ControlLogix', 'Micro850', 'HMI Design'],
    images: getProjectImages('beniharoune-dam-controllogix-l73'),
    localVideos: getProjectVideos('beniharoune-dam-controllogix-l73'),
    youtubeVideos: [],
    challenges: [
      'Achieving fast, deterministic response to sudden pressure surges in a critical national water infrastructure.'
    ],
    outcome:
      'Successfully reduced surge-related risks and improved operational safety at one of Algeria’s most important dams.',
    results: [
      'Built fast-cycle PLC routines to mitigate water hammer events.',
      'Validated performance under controlled surge scenarios.',
      'Improved operational safety for high-capacity pipelines.',
    ],
    timeline: [
      { date: '2023-05', title: 'Design & Modelling', description: 'Modelled pipeline transient response and sized arrestor systems.' },
      { date: '2023-10', title: 'PLC Development', description: 'Implemented fast-cycle PLC routines and protection interlocks.' },
      { date: '2024-02', title: 'Field Testing', description: 'Validated performance under controlled surge events.' }
    ],
    lessons: [
      'Use hardware-in-the-loop when timing is critical.',
      'Document test cases and expected responses thoroughly for operations teams.'
    ],
    artifacts: [
      { label: 'Field Test Report (PDF)', url: '/artifacts/1-water-hammer-report.pdf' }
    ]
  },
  {
    id: 'udp-discovery-tool',
    title: 'UDP-Based Network Discovery Tool',
    category: 'Embedded Software',
    description:
      'Designed a desktop application to automatically discover embedded devices on a local network using UDP broadcast communication.',
    technologies: ['C++', 'UDP/IP', 'Networking', 'Desktop GUI'],
    images: getProjectImages('udp-discovery'),
    localVideos: getProjectVideos('udp-discovery'),
    youtubeVideos: ['dQw4w9WgXcQ'],
    challenges: [
      'Ensuring reliable device discovery in noisy or high-traffic industrial network environments.'
    ],
    outcome:
      'Streamlined commissioning and maintenance workflows by eliminating manual IP scanning for field engineers.',
    results: [
      'Automated device discovery via UDP broadcast to reduce manual setup time.',
      'Added retries and timeouts to improve reliability in noisy networks.',
      'Packaged the tool as a desktop utility for field engineers.',
    ],
    timeline: [
      { date: '2022-11', title: 'Prototype', description: 'Built a UDP broadcast listener and simple GUI for results.' },
      { date: '2023-03', title: 'Robustness', description: 'Added retries, timeouts, and support for vendor-specific discovery packets.' },
      { date: '2023-07', title: 'Tooling', description: 'Packaged as a desktop utility with installer.' }
    ],
    lessons: [
      'Implement retries and exponential backoff for unreliable networks.',
      'Provide clear device identification to help field engineers act quickly.'
    ],
    artifacts: [
      { label: 'Source & Releases', url: 'https://github.com/yourusername/udp-discovery' }
    ]
  },
  {
    id: 'embedded-system-simulation',
    title: 'Multi-Node Embedded System Simulation',
    category: 'Systems Modeling',
    description:
      'Built a multi-node embedded system simulation using Renode to model distributed hardware behavior and sensor data.',
    technologies: ['Renode', 'FPGA', 'Python', 'Simulation'],
    images: getProjectImages('embedded-simulation'),
    localVideos: getProjectVideos('embedded-simulation'),
    youtubeVideos: ['dQw4w9WgXcQ', 'jNQXAC9IVRw', '9bZkp7q19f0'],
    challenges: [
      'Synchronizing multiple virtual nodes to accurately reflect timing constraints and physical interactions.'
    ],
    outcome:
      'Enabled extensive validation of control logic without the need for costly physical prototypes.',
    results: [
      'Created a multi-node Renode model to emulate distributed hardware behavior.',
      'Integrated simulation into CI for automated regression checks.',
      'Validated timing-sensitive features before hardware availability.',
    ],
    timeline: [
      { date: '2023-02', title: 'Model Setup', description: 'Created virtual nodes and mapped IO to simulated hardware.' },
      { date: '2023-06', title: 'Integration', description: 'Connected Renode models to CI for automated regression.' },
      { date: '2023-11', title: 'Validation', description: 'Validated timing-sensitive features and edge cases.' }
    ],
    lessons: [
      'Integrate simulation with CI to catch regressions early.',
      'Instrument virtual nodes to capture timing distributions for analysis.'
    ],
    artifacts: [
      { label: 'Simulation Scripts', url: '/artifacts/3-simulation-report.pdf' }
    ]
  },
  {
    id: 'battery-health-estimator',
    title: 'Battery Health & Life Estimator',
    category: 'Hardware / IoT',
    description:
      'Developed an Arduino-based tool to estimate remaining battery life and health using real-time discharge measurements.',
    technologies: ['Arduino', 'Embedded C', 'Analog Sensing'],
    images: getProjectImages('battery-health'),
    localVideos: getProjectVideos('battery-health'),
    youtubeVideos: ['dQw4w9WgXcQ', 'jNQXAC9IVRw'],
    challenges: [
      'Designing accurate analog measurement circuitry for small voltage variations under different load conditions.'
    ],
    outcome:
      'Produced a low-cost diagnostic device suitable for both consumer and light industrial battery monitoring.',
    results: [
      'Designed analog sensing circuitry for small voltage variations.',
      'Collected datasets across varying loads to validate accuracy.',
      'Improved robustness to noisy measurement environments.',
    ],
    timeline: [
      { date: '2022-07', title: 'Prototype', description: 'Built the first PCB and calibrated sensing amplifiers.' },
      { date: '2022-10', title: 'Testing', description: 'Collected datasets and validated the estimator under varying loads.' },
      { date: '2023-01', title: 'Deployment', description: 'Field tested units and improved robustness to noisy environments.' }
    ],
    lessons: [
      'Calibrate on a wide range of temperatures and loads.',
      'Provide simple calibration tools for technicians in the field.'
    ],
    artifacts: [
      { label: 'Estimator Datasheet', url: '/artifacts/4-battery-estimator.pdf' }
    ]
  },
  {
    id: 'siemens-sinamics-gm150-vfd',
    title: 'Siemens Sinamics GM 150 MV VFD Troubleshooting & Commissioning',
    category: 'Industrial Drive Systems',
    description:
      'Diagnosed and restored a non-operational Siemens Sinamics GM 150 MV VFD after 13 years of inactivity, completed comprehensive commissioning and parameter optimization.',
    technologies: ['Siemens Sinamics', 'STARTER Software', 'Drive Commissioning', 'Parameter Tuning'],
    images: getProjectImages('siemens-sinamics-gm150-vfd'),
    localVideos: getProjectVideos('siemens-sinamics-gm150-vfd'),
    videoTitle: '🎬 Tabalout\'s Dam',
    youtubeVideos: [],
    challenges: [
      'The VFD had not been operational for 13 years, requiring systematic troubleshooting to identify failed components and electrical issues.',
      'Addressing parameter misconfigurations and safely restoring medium-voltage drive operation under strict safety protocols.'
    ],
    outcome:
      'Successfully restored the drive to full operational status with proper parameter settings and comprehensive testing. Drive now performs reliably for industrial motor control applications with documented commissioning procedures.',
    results: [
      'Restored MV VFD operation after extended inactivity.',
      'Completed parameter configuration and full-load commissioning.',
      'Documented procedures for future maintenance and compliance.',
    ],
    timeline: [
      { date: '2024-Q1', title: 'Initial Diagnostics', description: 'Visual inspection, power checks, and fault code analysis to identify failed components.' },
      { date: '2024-Q2', title: 'Component Testing & Repair', description: 'Tested isolation with megohmmeters, replaced faulty capacitors, verified power electronics health.' },
      { date: '2024-Q3', title: 'Parameter Configuration', description: 'Used STARTER software to configure motor parameters, load profiles, and protection settings.' },
      { date: '2024-Q4', title: 'Commissioning & Validation', description: 'Full-load testing, performance validation, and creation of commissioning documentation.' }
    ],
    lessons: [
      'Isolation resistance testing with megohmmeters is critical before energizing high-voltage equipment.',
      'Understanding Siemens parameter structure and commissioning workflows accelerates troubleshooting.',
      'Thorough documentation of all parameter changes is essential for future maintenance and compliance.',
      'STARTER software provides powerful tools for real-time monitoring, tuning, and fault diagnostics.',
      'Safety procedures and lock-out/tag-out protocols are non-negotiable when working with MV drives.',
      'Historical commissioning records help identify patterns and potential failure modes in drive operation.'
    ],
    artifacts: [
      { label: 'Commissioning Report', url: '/artifacts/sinamics-gm150-commissioning.pdf' },
      { label: 'Parameter Configuration Guide', url: '/artifacts/sinamics-gm150-parameters.pdf' }
    ]
  },
  {
    id: 'softstarters-hmi-lvgl',
    title: 'softstarters HMI Development with LVGL',
    category: 'software / Embedded Systems / screens',
    description:
      'Developed a graphical HMI for industrial CeStarter (cevie softstarter) using the LVGL library, enabling operators to monitor and control the equipment with intuitive visualizations.',
    technologies: ['STM32', 'LVGL', 'Embedded C', 'Industrial HMI Design'],
    images: getProjectImages('softstarters-hmi-lvgl'),
    localVideos: getProjectVideos('softstarters-hmi-lvgl'),
    youtubeVideos: [],
    challenges: [
      'Designing a responsive and intuitive interface for industrial operators with limited memory space and limited resolution.',
      'Optimizing graphical performance on resource-constrained embedded hardware.' 
      
    ],
    outcome:
      'Created a clear monitoring view that helps operators understand system behavior and prioritize maintenance actions based on data trends.',
    results: [
      'Implemented a responsive HMI with LVGL on STM32 hardware.',
      'Developed real-time data visualization for softstarter parameters and status.',
      'Optimized memory usage and graphical performance for embedded deployment.'
    ],
    // timeline: [
    //   { date: '2025-01', title: 'Requirements & Data Collection', description: 'Defined KPIs and collected sample industrial datasets for the prototype.' },
    //   { date: '2024-05', title: 'Modeling & Dashboard', description: 'Developed anomaly detection logic and a user-friendly visualization layer.' },
    //   { date: '2024-09', title: 'Validation', description: 'Tested the dashboard against real operational scenarios and refined alert logic.' }
    // ],
    lessons: [
      'Prioritize user experience and clarity in industrial HMIs to reduce operator errors.',
      'Optimize graphical assets and memory usage for embedded systems with limited resources.',
      'Use LVGL features effectively to create responsive and visually appealing interfaces.'
    ],
    artifacts: [
      { label: 'Project Overview', url: '/artifacts/softstarters-hmi-lvgl-overview.pdf' }
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'CevieGroup, Algiers',
    role: 'Industrial Automation & Embedded Systems Engineer',
    period: 'Sept 2024 – Present',
    description: [
      'Developing, testing, and commissioning Allen-Bradley PLC systems for water hammer arrestor applications.',
      'Integrating Schneider M580 hot-standby architectures using Modbus TCP for remote I/O communication.',
      'Leading PLC software development for the Adrar wastewater treatment facility.',
      'Designing STM32-based soft starter HMIs using LVGL and producing electrical schematics with EPLAN.',
      'Creating desktop engineering tools for UDP-based industrial device discovery.'
    ]
  },
  {
    company: 'Sonelgaz, Setif',
    role: 'Control Engineering Intern',
    period: 'Feb 2024',
    description: [
      'Supported deployment and troubleshooting of grid protection and embedded control systems.',
      'Assisted testing teams during field evaluations and contributed to technical documentation.'
    ]
  },
  {
    company: 'Mobilis, Setif',
    role: 'Maintenance Intern',
    period: 'Mar 2022',
    description: [
      'Participated in preventive and corrective maintenance of telecom tower equipment.',
      'Collected and analyzed field performance data for site optimization.'
    ]
  }
];

export const SKILLS: Skill[] = [
  { name: 'Allen-Bradley (Studio 5000)', level: 90, category: 'PLC/SCADA' },
  { name: 'Schneider (Control Expert)', level: 85, category: 'PLC/SCADA' },
  { name: 'STM32 & LVGL', level: 88, category: 'Embedded Systems' },
  { name: 'Embedded C', level: 92, category: 'Software' },
  { name: 'C / C++ & Python', level: 85, category: 'Software' },
  { name: 'EPLAN Electric P8', level: 80, category: 'Electrical Design' },
  { name: 'Industrial Networks (Modbus TCP)', level: 90, category: 'Industrial Communication' },
  { name: 'FPGAs & HDL', level: 75, category: 'Hardware' }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: 'What are your core technical strengths?',
    answer:
      'My expertise lies in industrial automation and embedded systems, with strong hands-on experience in Allen-Bradley and Schneider PLC platforms, as well as STM32 firmware development with modern graphical interfaces using LVGL.'
  },
  {
    question: 'Are you available for international projects?',
    answer:
      'Yes. I am based in Setif, Algeria, and open to international opportunities, including remote roles and on-site commissioning projects.'
  },
  {
    question: 'Which industrial communication protocols do you use?',
    answer:
      'I regularly work with Modbus TCP/RTU, EtherNet/IP, and TCP/UDP-based communication for both industrial automation and embedded applications.'
  },
  {
    question: 'What is your educational background?',
    answer:
      'I hold a Master’s degree in Computer Engineering (2024) and a Bachelor’s degree in Electrical and Electronics Engineering (2022) from IGEE (formerly INELEC).'
  }
];
