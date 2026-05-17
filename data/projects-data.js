/**
 * projects-data.js
 * Add new projects here only — cards and modals render automatically.
 */

export const PROJECTS_DATA = [
  {
    id: 'safety-bracelet',
    title: 'Safety Bracelet',
    shortDescription:
      'Futuristic women’s safety wearable with GPS, LoRa, and SOS — no SIM or subscription required.',
    fullDescription:
      'A next-generation safety bracelet powered by ESP32-C3 with integrated GPS tracking, LoRa long-range communication, vibration motor alerts, and one-tap emergency SOS. Engineered for reliability in critical moments without cellular subscriptions or SIM dependencies.',
    image: 'assets/images/project-safety.svg',
    video: null,
    category: 'wearables',
    technologies: ['ESP32-C3', 'GPS', 'LoRa', 'C++', 'Embedded'],
    links: {
      demo: '#',
      github: 'https://github.com/navjot1314/smart-safety-bracelet',
    },
    highlights: [
      'Subscription-free emergency connectivity',
      'Low-power firmware with wake-on-motion',
      'Encrypted LoRa mesh-ready protocol',
    ],
    year: '2024',
    featured: true,
  },
  {
    id: 'holo-mat',
    title: 'Holo Mat',
    shortDescription:
      'AI-powered interactive projection mat creating immersive smart surfaces with Raspberry Pi and sensors.',
    fullDescription:
      'An intelligent projection surface that transforms any floor or table into an interactive canvas. Uses Raspberry Pi, depth/proximity sensors, and ML-driven gesture recognition to deliver responsive visuals, games, and productivity overlays.',
    image: 'assets/images/project-holo.svg',
    video: null,
    category: 'hardware',
    technologies: ['Raspberry Pi', 'Python', 'Computer Vision', 'Sensors'],
    links: {
      demo: '#',
      github: 'https://github.com/navjot1314',
    },
    highlights: [
      'Real-time touch-free interaction',
      'Modular scene engine for apps',
      'Calibrated multi-sensor fusion',
    ],
    year: '2023',
    featured: true,
  },
  {
    id: 'brain-tumor-ai',
    title: 'Brain Tumor Recognition AI',
    shortDescription:
      'CNN-based system detecting brain tumors from MRI scans using deep learning and image processing.',
    fullDescription:
      'A medical imaging pipeline that preprocesses MRI slices, augments datasets, and classifies tumor regions using convolutional neural networks. Includes evaluation metrics, Grad-CAM visualizations, and a clean inference API for batch screening.',
    image: 'assets/images/project-brain.svg',
    video: null,
    category: 'ai',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'CNN', 'NumPy'],
    links: {
      demo: '#',
      github: 'https://github.com/navjot1314/brain-tumor-detection-cnn',
    },
    highlights: [
      'High-accuracy tumor segmentation',
      'Explainable AI heatmaps',
      'Portable inference pipeline',
    ],
    year: '2023',
    featured: true,
  },
  {
    id: 'wall-e-robot',
    title: 'WALL-E Style Robot',
    shortDescription:
      'Emotional companion robot with offline voice recognition and personality simulation on Raspberry Pi.',
    fullDescription:
      'A charming mobile robot inspired by WALL-E, featuring expressive animations, offline speech recognition, obstacle avoidance, and a personality engine that adapts responses based on interaction history — all running on edge hardware without cloud dependency.',
    image: 'assets/images/project-robot.svg',
    video: null,
    category: 'robotics',
    technologies: ['Raspberry Pi', 'Python', 'Motor Control', 'Speech', 'GPIO'],
    links: {
      demo: '#',
      github: 'https://github.com/navjot1314',
    },
    highlights: [
      'Offline voice commands',
      'Emotive LED & servo expressions',
      'Autonomous navigation stack',
    ],
    year: '2022',
    featured: true,
  },
];
