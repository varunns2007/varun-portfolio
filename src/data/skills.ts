export interface SkillItem {
  name: string
  status: 'practical' | 'exploring'
  iconSlug?: string
  brandColor: string
}

export interface SkillCategory {
  id: string
  title: string
  subtitle: string
  accent: string
  items: SkillItem[]
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Systems, ML pipelines, web interfaces & cross-platform mobile',
    accent: '#8B5CF6',
    items: [
      { name: 'Python', status: 'practical', iconSlug: 'python', brandColor: '#3776AB' },
      { name: 'C', status: 'practical', iconSlug: 'c', brandColor: '#A8B9CC' },
      { name: 'C++', status: 'practical', iconSlug: 'cplusplus', brandColor: '#00599C' },
      { name: 'Java', status: 'practical', iconSlug: 'openjdk', brandColor: '#EA2D2E' },
      { name: 'JavaScript', status: 'practical', iconSlug: 'javascript', brandColor: '#F7DF1E' },
      { name: 'TypeScript', status: 'practical', iconSlug: 'typescript', brandColor: '#3178C6' },
      { name: 'Dart', status: 'practical', iconSlug: 'dart', brandColor: '#0175C2' },
      { name: 'SQL', status: 'practical', iconSlug: 'mysql', brandColor: '#4479A1' },
    ],
  },
  {
    id: 'ai-cv',
    title: 'AI & Computer Vision',
    subtitle: 'Object detection, anomaly scoring, numerical pipelines & agent orchestration',
    accent: '#22D3EE',
    items: [
      { name: 'YOLO', status: 'practical', iconSlug: 'ultralytics', brandColor: '#111F68' },
      { name: 'OpenCV', status: 'practical', iconSlug: 'opencv', brandColor: '#5C3EE8' },
      { name: 'NumPy', status: 'practical', iconSlug: 'numpy', brandColor: '#013243' },
      { name: 'SciPy', status: 'practical', iconSlug: 'scipy', brandColor: '#8CAAE6' },
      { name: 'Scikit-learn', status: 'practical', iconSlug: 'scikitlearn', brandColor: '#F7931E' },
      { name: 'LangGraph', status: 'exploring', iconSlug: 'langchain', brandColor: '#1C3C3C' },
    ],
  },
  {
    id: 'optimization',
    title: 'Optimization & Quantum Formulations',
    subtitle: 'Combinatorial routing, MILP & quantum-inspired problem modeling',
    accent: '#34D399',
    items: [
      { name: 'QUBO', status: 'exploring', brandColor: '#34D399' },
      { name: 'Qiskit', status: 'exploring', iconSlug: 'qiskit', brandColor: '#6929C4' },
      { name: 'Genetic Algorithms', status: 'exploring', brandColor: '#22D3EE' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive interfaces, design systems & WebGL 3D experiences',
    accent: '#3B82F6',
    items: [
      { name: 'HTML', status: 'practical', iconSlug: 'html5', brandColor: '#E34F26' },
      { name: 'CSS', status: 'practical', iconSlug: 'css3', brandColor: '#1572B6' },
      { name: 'React', status: 'practical', iconSlug: 'react', brandColor: '#61DAFB' },
      { name: 'Next.js', status: 'exploring', iconSlug: 'nextdotjs', brandColor: '#FFFFFF' },
      { name: 'Tailwind CSS', status: 'practical', iconSlug: 'tailwindcss', brandColor: '#06B6D4' },
      { name: 'Three.js', status: 'practical', iconSlug: 'threedotjs', brandColor: '#FFFFFF' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'High-throughput APIs, telemetry ingestion & microservices',
    accent: '#8B5CF6',
    items: [
      { name: 'FastAPI', status: 'practical', iconSlug: 'fastapi', brandColor: '#009688' },
      { name: 'Flask', status: 'practical', iconSlug: 'flask', brandColor: '#FFFFFF' },
      { name: 'Node.js', status: 'practical', iconSlug: 'nodedotjs', brandColor: '#339933' },
      { name: 'Express.js', status: 'exploring', iconSlug: 'express', brandColor: '#FFFFFF' },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Containerization, Unix environments & version-controlled delivery',
    accent: '#22D3EE',
    items: [
      { name: 'Docker', status: 'practical', iconSlug: 'docker', brandColor: '#2496ED' },
      { name: 'Linux', status: 'practical', iconSlug: 'linux', brandColor: '#FCC624' },
      { name: 'Git', status: 'practical', iconSlug: 'git', brandColor: '#F05032' },
      { name: 'GitHub', status: 'practical', iconSlug: 'github', brandColor: '#FFFFFF' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    subtitle: 'Cross-platform companion apps & Bluetooth Low Energy telemetry',
    accent: '#FB7185',
    items: [
      { name: 'Flutter', status: 'practical', iconSlug: 'flutter', brandColor: '#02569B' },
      { name: 'Dart', status: 'practical', iconSlug: 'dart', brandColor: '#0175C2' },
      { name: 'BLE Integration', status: 'practical', iconSlug: 'bluetooth', brandColor: '#0082FC' },
    ],
  },
  {
    id: 'geospatial',
    title: 'Geospatial Technologies',
    subtitle: 'Earth observation spectral processing & vector spatial analysis',
    accent: '#14B8A6',
    items: [
      { name: 'Sentinel-2', status: 'practical', brandColor: '#14B8A6' },
      { name: 'Rasterio', status: 'practical', brandColor: '#34D399' },
      { name: 'Shapely', status: 'practical', brandColor: '#22D3EE' },
      { name: 'GIS', status: 'practical', iconSlug: 'leaflet', brandColor: '#199900' },
    ],
  },
  {
    id: 'iot',
    title: 'IoT & Embedded Systems',
    subtitle: 'Microcontroller firmware, optical/environmental sensing & actuation',
    accent: '#F59E0B',
    items: [
      { name: 'ESP32', status: 'practical', iconSlug: 'espressif', brandColor: '#E7352C' },
      { name: 'IR Sensors', status: 'practical', brandColor: '#FB7185' },
      { name: 'Ultrasonic Sensors', status: 'practical', brandColor: '#22D3EE' },
      { name: 'GPS', status: 'practical', brandColor: '#34D399' },
    ],
  },
  {
    id: 'data',
    title: 'Data Analytics & Databases',
    subtitle: 'Exploratory analysis, visualization & relational/document storage',
    accent: '#3B82F6',
    items: [
      { name: 'Pandas', status: 'practical', iconSlug: 'pandas', brandColor: '#150458' },
      { name: 'Matplotlib', status: 'practical', brandColor: '#11557C' },
      { name: 'Seaborn', status: 'practical', brandColor: '#4C72B0' },
      { name: 'MySQL', status: 'practical', iconSlug: 'mysql', brandColor: '#4479A1' },
      { name: 'MongoDB', status: 'exploring', iconSlug: 'mongodb', brandColor: '#47A248' },
      { name: 'SQLite', status: 'practical', iconSlug: 'sqlite', brandColor: '#003B57' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'Daily engineering environment & API validation utilities',
    accent: '#A1A1AA',
    items: [
      { name: 'VS Code', status: 'practical', iconSlug: 'visualstudiocode', brandColor: '#007ACC' },
      { name: 'Antigravity', status: 'practical', brandColor: '#8B5CF6' },
      { name: 'Postman', status: 'practical', iconSlug: 'postman', brandColor: '#FF6C37' },
    ],
  },
]
