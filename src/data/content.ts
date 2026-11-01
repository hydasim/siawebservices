export interface ProjectData {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  badge: string;
  cols: 'large' | 'compact';
  deliverables: string[];
  specs: {
    hardware: string;
    chip: string;
    velocity: string;
    retention: string;
  };
  overview: string;
  linkText: string;
}

export const PROJECTS: ProjectData[] = [
  {
    id: 'gyan-ai',
    title: 'Gyan AI',
    category: 'App Development · AI & Machine Learning · Software Design',
    tagline: 'AI-Powered Educational Management Platform',
    overview: 'Gyan AI brings together course management, attendance tracking, academic progress monitoring, performance analytics, and an integrated AI chatbot to simplify academic management and enhance student learning.',
    description: 'A comprehensive educational application designed to simplify academic management and enhance student learning. It brings together course management, attendance tracking, academic progress monitoring, performance analytics, and an integrated AI chatbot to help students with learning and academic queries.',
    image: '/assets/aistudio/Screenshot_2026-11-01_202104_ab826c9e.png',
    badge: 'AI & Education',
    cols: 'large',
    deliverables: ['Course Management Engine', 'Attendance & Progress Tracking', 'Integrated Academic AI Chatbot'],
    specs: {
      hardware: 'Cloud-Connected Web & Mobile',
      chip: 'Conversational Educational LLM',
      velocity: '<250ms Query Response',
      retention: 'High Academic Engagement'
    },
    linkText: 'View Project'
  },
  {
    id: 'mineguard',
    title: 'MineGuard',
    category: 'Hardware · IoT · AI & Machine Learning · App Development',
    tagline: 'AI-Powered Real-Time Mine Safety and Subsidence Monitoring System',
    overview: 'An intelligent mine safety solution combining IoT hardware devices, wireless communication, and machine learning models to monitor underground mining conditions, predict potential subsidence risks, and generate early warnings with offline worker support.',
    description: 'An intelligent mine safety solution combining IoT hardware devices, wireless communication, and machine learning models to monitor underground mining conditions, predict potential subsidence risks, and generate early warnings. It also includes a dedicated worker mobile application designed to operate completely offline, ensuring access to critical safety information even in areas without internet connectivity.',
    image: '/assets/aistudio/image_8648e663.png',
    badge: 'IoT & Safety',
    cols: 'compact',
    deliverables: ['Underground IoT Sensor Hardware', 'Subsidence Prediction Machine Learning', 'Offline-First Worker Mobile App'],
    specs: {
      hardware: 'Rugged Sub-Surface IoT Device',
      chip: 'Predictive Subsidence ML Model',
      velocity: 'Real-Time Hazard Alerting',
      retention: '100% Offline Accessibility'
    },
    linkText: 'View Project'
  },
  {
    id: 'datara',
    title: 'Datara',
    category: 'Website Development · Software Development · Productivity Tools',
    tagline: 'Intelligent File Scanning and Duplicate Content Detection Tool',
    overview: 'A web-based productivity tool that scans PDFs, PowerPoint presentations, Excel spreadsheets, and office documents to identify repeated content, allowing users to review duplicates and download cleaned files.',
    description: 'A web-based productivity tool that scans multiple file formats, including PDFs, PowerPoint presentations, Excel spreadsheets, and other documents, to identify repeated content. Users can review detected duplicates, understand exactly what content has been duplicated, and download cleaned files while retaining access to the original versions.',
    image: '/assets/aistudio/image_7190eb1b.png',
    badge: 'Productivity Tool',
    cols: 'compact',
    deliverables: ['Multi-Format Document Scanner', 'Visual Duplicate Review Interface', 'Non-Destructive Clean File Exporter'],
    specs: {
      hardware: 'High-Performance Web Engine',
      chip: 'Content Hash & Text Comparison',
      velocity: 'Instant Document Processing',
      retention: 'Zero Original Data Loss'
    },
    linkText: 'View Project'
  },
  {
    id: 'medit',
    title: 'Medit',
    category: 'App Development · Healthcare · Software Design',
    tagline: 'Integrated Healthcare and Medical Management Platform',
    overview: 'A comprehensive healthcare platform connecting patients, doctors, and hospitals through a unified digital ecosystem featuring appointments, hospital services, medicine delivery, and organ donation connections.',
    description: 'A comprehensive healthcare platform connecting patients, doctors, and hospitals through a unified digital ecosystem. It offers features such as doctor appointment booking, hospital services, medicine booking, and an organ donation module designed to facilitate connections between donors and recipients.',
    image: '/assets/aistudio/image_cb38eda0.png',
    badge: 'Healthcare',
    cols: 'large',
    deliverables: ['Doctor Appointment Booking', 'Hospital & Medicine Services', 'Organ Donor & Recipient Module'],
    specs: {
      hardware: 'Secure Mobile & Web Ecosystem',
      chip: 'Encrypted Patient Data Vault',
      velocity: 'Instant Scheduling & Matching',
      retention: 'Unified Medical Care Journey'
    },
    linkText: 'View Project'
  },
  {
    id: 'chikitsa',
    title: 'Chikitsa',
    category: 'App Development · Healthcare · Mental Well-being',
    tagline: 'Digital Mental Wellness and Emotional Well-being Platform',
    overview: 'A mental wellness application supporting individuals with stress relief, appointment booking, interactive wellness games, music, and accessible emotional health resources.',
    description: 'A mental wellness application designed to support individuals experiencing stress and emotional difficulties. It provides appointment booking, interactive stress-relief games, music, and wellness resources to encourage emotional well-being and make mental health support more accessible.',
    image: '/assets/aistudio/image_ce78da01.png',
    badge: 'Mental Wellness',
    cols: 'compact',
    deliverables: ['Mental Health Appointments', 'Interactive Stress-Relief Mini Games', 'Calming Music & Wellness Library'],
    specs: {
      hardware: 'Accessible Mobile Platform',
      chip: 'Interactive Wellness Engine',
      velocity: 'Immediate Emotional Support',
      retention: 'Sustained User Well-being'
    },
    linkText: 'View Project'
  },
  {
    id: 'regret',
    title: 'Regret',
    category: 'Video Editing · Filmmaking · Content Production',
    tagline: 'Independently Produced Short Film',
    overview: 'An independently produced short film entirely conceptualized, shot, and edited by our team, involving end-to-end filmmaking, cinematography, scene execution, and post-production on YouTube.',
    description: 'An independently produced short film entirely conceptualized, shot, and edited by our team. The project involved end-to-end filmmaking, including production planning, cinematography, scene execution, and post-production editing. The completed film is available on YouTube.',
    image: '/assets/aistudio/Screenshot_2026-11-01_203940_ab4aa760.png',
    badge: 'Cinema & Video',
    cols: 'compact',
    deliverables: ['Production Planning & Scripting', 'Cinematography & Scene Direction', 'Post-Production Color & Audio Editing'],
    specs: {
      hardware: 'Cinema Camera & Lighting Setup',
      chip: 'Professional Studio Post-Suite',
      velocity: 'Completed YouTube Premiere',
      retention: 'End-to-End Creative Execution'
    },
    linkText: 'View Project'
  },
  {
    id: 'nomad-nivas',
    title: 'Nomad Nivas',
    category: 'Website Development · AI · Software Design',
    tagline: 'AI-Powered Travel Planning and Itinerary Platform',
    overview: 'A comprehensive travel planning website integrating an AI chatbot to assist users with destination discovery, customized travel recommendations, and personalized itinerary creation.',
    description: 'A comprehensive travel planning website that helps users discover destinations and create personalized travel itineraries. It integrates an AI chatbot to assist users with travel recommendations, itinerary creation, destination information, and travel-related queries.',
    image: '/assets/aistudio/Screenshot_2026-10-28_214721_c1b128aa.png',
    badge: 'AI Travel',
    cols: 'large',
    deliverables: ['Personalized Itinerary Creator', 'Destination Recommendation Engine', 'Integrated AI Travel Assistant'],
    specs: {
      hardware: 'Responsive Travel Web Hub',
      chip: 'Destination AI Intelligence',
      velocity: 'Instant Custom Itineraries',
      retention: 'High Travel Planning Engagement'
    },
    linkText: 'View Project'
  },
  {
    id: 'inam-ul-khaliq',
    title: 'Inam Ul Khaliq – Reel Editing',
    category: 'Video Editing · Social Media Content Creation',
    tagline: 'Social Media Video Editing and Content Production',
    overview: 'Short-form social media video editing and production for content creator Inam Ul Khaliq (19K followers), generating high engagement with reels achieving nearly 200K organic views.',
    description: 'Edited social media reels for Inam Ul Khaliq, a content creator with approximately 19K followers. The edited content gained significant traction, with reels reaching nearly 200K views. This project demonstrates practical experience in short-form video editing, audience engagement, and social media content production.',
    image: '/assets/aistudio/image_1a7ef970.png',
    badge: 'Social Content',
    cols: 'compact',
    deliverables: ['Viral Short-Form Video Editing', 'Audience Retention Pacing', 'Sound & Visual Hook Design'],
    specs: {
      hardware: 'High-Definition Vertical Video',
      chip: 'Pacing & Transition Optimization',
      velocity: 'Up to 200K Views Per Reel',
      retention: '19K+ Follower Community Reach'
    },
    linkText: 'View Project'
  },
  {
    id: 'resq',
    title: 'ResQ',
    category: 'App Development · Software Design · Bluetooth Mesh · Emergency Tech',
    tagline: 'Offline-First Emergency Communication and Rescue Application',
    overview: 'An offline-first emergency communication application using Bluetooth mesh networking to keep people connected during network outages and disaster scenarios with SOS alerts and rescue coordination.',
    description: 'An offline-first emergency communication application designed to keep people connected during network outages and disaster situations. It uses Bluetooth mesh networking to facilitate communication between nearby devices without requiring an internet connection. Features include SOS alerts, emergency messaging, location sharing, nearby emergency requests, and community-based rescue coordination.',
    image: '/assets/aistudio/Screenshot_2026-10-31-14-06-14-14_c0ec8a698b7709f23aa0d54a1540757e.jpg_db911d56.jpeg',
    badge: 'Emergency Tech',
    cols: 'large',
    deliverables: ['Bluetooth Mesh Peer-to-Peer Protocol', 'Zero-Internet SOS Alert System', 'Community Rescue Coordination UI'],
    specs: {
      hardware: 'Low-Energy Bluetooth Radio',
      chip: 'Decentralized Mesh Networking',
      velocity: 'Instant Direct Device Handshake',
      retention: '100% Offline Disaster Operation'
    },
    linkText: 'View Project'
  }
];

export interface PhoneProfile {
  id: string;
  name: string;
  title: string;
  avatar: string;
  vCardName: string;
  whatsappMessage: string;
  instagramHandle: string;
  reviewTitle: string;
  ratingScore: string;
}

export const PHONE_PROFILES: Record<string, PhoneProfile> = {
  lenna: {
    id: 'lenna',
    name: 'Lenna Nair',
    title: 'Studio Architectural Practice',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPGEubblMusvgGw2EafhLznNPddq_EcmeSU1aMGU2gBnYLkHUXjGE37-qjjaxW7L3hFoo45caNyGoYoZD60TM0EyNPEqdqbrsoIiCv6NiUV1EA_uAZLscbbriDK1lpz-14VylpB_LqsRYAj6yA1X36DbMaJPR5Fz99QQM3xHMUIqBfPeK9xRe6KXL_OByK6f7qNd9uuGmdwssFzRhMPoFxIvxDUGCB6MVj_74lPt1Jze6Q0V5TxOIl',
    vCardName: 'Lenna_Nair_Architecture.vcf',
    whatsappMessage: 'Hello Lenna, I saw your architectural portfolio via the NFC card...',
    instagramHandle: '@lenna.architecture',
    reviewTitle: 'Studio Architecture Practice Review',
    ratingScore: '5.0 ★'
  },
  roast: {
    id: 'roast',
    name: 'Roast & Relish',
    title: 'Specialty Roastery & Brunch Café',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_R5QnxT2owCMkD_aiAqjbdArNQQR69WG5sufStytvwhDXgntTXGngcjJV-2QABBr4qrhw24Fp0XRABlhv2zMaHDYfzY4xGRUzaH8bwVdSqj3leqA3TLG8bu7wD55eJg7OR45sWXqBOr6d_vOUj5LKkB4SVM7OXi-VooQj_CASbwDlhKuu1_ytL5ARtolTBwvEswBj7LJF2MLW-KPMG-gRMZvvUq_DfeHXtgduHJwxp7MsmbIY9s3K',
    vCardName: 'Roast_and_Relish_Cafe.vcf',
    whatsappMessage: 'Hi Roast & Relish! I would like to reserve a table for brunch...',
    instagramHandle: '@roastandrelish.hyd',
    reviewTitle: 'Roast & Relish Google Review',
    ratingScore: '4.9 ★'
  }
};
