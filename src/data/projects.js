export const projects = [
  {
    id: 'deepfake',
    category: 'AI-ML',
    title: 'Cross-Lingual Audio Deepfake Detection',
    subtitle: 'Using Vision Transformers',

    blurb:
      'An audio deepfake detection system that turns sound into Mel-spectrogram images and classifies them with Vision Transformers.',
    bullets: [
      'Converted audio into Mel-spectrogram images for vision-based classification.',
      'Trained on 126K+ multilingual audio samples.',
      'Built on Vision Transformers for cross-lingual generalization.',
    ],
    tech: ['Python', 'PyTorch', 'HuggingFace Transformers', 'Torchaudio', 'Librosa'],
    repo: '',
    demo: '',
  },
  {
    id: 'fairness',
    category: 'AI-ML',
    title: 'Adaptive Fairness for Skin Cancer Diagnosis',
    subtitle: 'RAFA-FL · Real-Time Federated Learning',

    blurb:
      'RAFA-FL is a federated learning framework for fair skin cancer diagnosis across diverse skin tones, with privacy-preserving distributed training and real-time inference optimized for edge devices.',
    bullets: [
      'Implemented EfficientNet-B0 with the Flower federated framework.',
      'Focused on fairness across diverse skin tones.',
      'Privacy-preserving distributed training across clients.',
    ],
    tech: ['Python', 'PyTorch', 'EfficientNet-B0', 'Flower'],
    repo: '',
    demo: '',
  },
  {
    id: 'iot',
    category: 'AI-ML',
    title: 'Network Anomaly Detection in IoT',
    subtitle: 'Distill-TCN · Knowledge-Distilled TCN',

    blurb:
      'Distill-TCN is a lightweight IoT intrusion detection system that compresses the model with knowledge distillation on temporal convolutional networks while keeping strong accuracy.',
    bullets: [
      'Built on the IoT-23 intrusion detection dataset.',
      'Reduced model size from 2.0 MB to 0.5 MB via knowledge distillation.',
      'Achieved 87.54% detection accuracy.',
    ],
    tech: ['Python', 'TensorFlow', 'TCN'],
    repo: '',
    demo: '',
  },
  {
    id: 'hrms',
    category: 'FULL-STACK',
    title: 'Full-Stack HR Management System',
    subtitle: 'Role-based Human Resource Platform',

    blurb:
      'A role-based HR application covering the employee lifecycle, from attendance and payroll to recruitment and reporting.',
    bullets: [
      'Employee, attendance, and leave management modules.',
      'Payroll processing with automated payslip generation.',
      'Recruitment and reporting modules behind JWT auth.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    repo: 'https://github.com/Athul-27/HRMS-project',
    demo: '',
  },
  {
    id: 'nspay',
    category: 'FULL-STACK',
    title: 'NSPay',
    subtitle: 'AI-Native Procurement & Travel Command Center',

    blurb:
      'An AI-native procurement and travel platform: describe a need in plain language and NSPay parses it into a structured request, checks policy and budget gates, routes multi-step approvals, and rolls every rupee into monthly project spend.',
    bullets: [
      'Floating AI assistant turns plain-language requests into structured cards with confidence scores.',
      'Template-driven approval chains routed by INR amount bands, with hard budget blocks.',
      'Nine currencies normalized to INR, with monthly rollups and Excel + PDF export.',
    ],
    tech: ['React 19', 'Express 5', 'TypeScript', 'PostgreSQL', 'Prisma'],
    repo: 'https://github.com/Athul-27/NSPay',
    demo: '',
  },
  {
    id: 'piratedrop',
    category: 'TOOLING',
    title: 'PirateDrop',
    subtitle: 'P2P File Sharing, No Terminal Required',

    blurb:
      'A polished desktop app that wraps the croc CLI for peer-to-peer file transfers: send files and folders directly between machines, or store an encrypted copy with expiring share codes.',
    bullets: [
      'Drag-and-drop send/receive queue with live speed and ETA parsed from croc output.',
      'Direct P2P or encrypted store mode with custom expiration and download limits.',
      'Neo-brutalist single-file Windows build with croc bundled, no separate install.',
    ],
    tech: ['Python', 'croc', 'PyInstaller'],
    repo: 'https://github.com/Athul-27/PirateDrop',
    demo: '',
  },
  {
    id: 'rubiks',
    category: 'AI-ML',
    title: 'Rubik\'s Cube Solver',
    subtitle: 'Computer Vision + Two-Phase Kociemba',

    blurb:
      'An end-to-end web application that scans a physical Rubik\'s Cube from live webcam footage with computer vision, then solves it with the Kociemba two-phase algorithm.',
    bullets: [
      'Dynamic HSV color segmentation insulates sticker tracking from volatile lighting.',
      'Real-time 3x3 grid mapping samples center pixels into a 54-character state string.',
      'Flask REST API validates cube states and returns solutions to a decoupled frontend.',
    ],
    tech: ['Python', 'Flask', 'OpenCV', 'NumPy', 'Kociemba'],
    repo: 'https://github.com/Athul-27/Rubik-s-Cube',
    demo: '',
  },
  {
    id: 'portfolio-store',
    category: 'FULL-STACK',
    title: 'Digital Portfolio Store',
    subtitle: 'Multi-Role Platform for Creative Professionals',

    blurb:
      'A full-stack Django platform where photographers, makeup artists, and content creators collaborate with customers, managing the whole portfolio workflow from booking and payment to final delivery.',
    bullets: [
      'Five scoped roles: administrator, customer, photographer, makeup artist, and creator.',
      'Appointment booking, payments, feedback, and project progress tracking.',
      'File uploads plus an admin dashboard for users, portfolios, and payments.',
    ],
    tech: ['Python', 'Django', 'SQLite', 'Bootstrap 5'],
    repo: 'https://github.com/Athul-27/digital-portfolio-store',
    demo: '',
  },
  {
    id: 'tachiyomi',
    category: 'TOOLING',
    title: 'TachiyomiJ2K Backup Extractor',
    subtitle: 'Legacy .tachibk Recovery CLI',

    blurb:
      'An open-source Python CLI that extracts and inspects legacy TachiyomiJ2K backups: decompresses GZIP archives, parses Protocol Buffers, and exports manga metadata without the original application.',
    bullets: [
      'Reads compressed .tachibk protobuf backups with no original app or schema required.',
      'Exports manga metadata (titles, genres, status, cover URLs) as JSON.',
      'Generates a clean PDF of the entire extracted manga library.',
    ],
    tech: ['Python 3.12', 'Protocol Buffers', 'CLI'],
    repo: 'https://github.com/Athul-27/tachiyomij2k-backup-extractor',
    demo: '',
  },
]
