import {
  siBluetooth,
  siC,
  siCplusplus,
  siCss3,
  siDart,
  siDocker,
  siEspressif,
  siExpress,
  siFastapi,
  siFlask,
  siFlutter,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siLangchain,
  siLeaflet,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siOpencv,
  siOpenjdk,
  siPandas,
  siPostman,
  siPython,
  siQiskit,
  siReact,
  siScikitlearn,
  siScipy,
  siSqlite,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
} from 'simple-icons'
import { Atom, Cpu, Database, Globe, Navigation, Radio, Radar, ScanSearch, Sparkles, TerminalSquare, Waves } from 'lucide-react'

interface SimpleIconData {
  path: string
  hex: string
  title: string
}

const ICON_MAP: Record<string, SimpleIconData> = {
  python: siPython,
  c: siC,
  cplusplus: siCplusplus,
  openjdk: siOpenjdk,
  java: siOpenjdk,
  javascript: siJavascript,
  typescript: siTypescript,
  dart: siDart,
  mysql: siMysql,
  sql: siMysql,
  opencv: siOpencv,
  numpy: siNumpy,
  scipy: siScipy,
  scikitlearn: siScikitlearn,
  'scikit-learn': siScikitlearn,
  langchain: siLangchain,
  langgraph: siLangchain,
  qiskit: siQiskit,
  html5: siHtml5,
  html: siHtml5,
  css3: siCss3,
  css: siCss3,
  react: siReact,
  nextdotjs: siNextdotjs,
  'next.js': siNextdotjs,
  tailwindcss: siTailwindcss,
  'tailwind css': siTailwindcss,
  threedotjs: siThreedotjs,
  'three.js': siThreedotjs,
  fastapi: siFastapi,
  flask: siFlask,
  nodedotjs: siNodedotjs,
  'node.js': siNodedotjs,
  express: siExpress,
  'express.js': siExpress,
  docker: siDocker,
  linux: siLinux,
  git: siGit,
  github: siGithub,
  flutter: siFlutter,
  bluetooth: siBluetooth,
  ble: siBluetooth,
  'ble integration': siBluetooth,
  leaflet: siLeaflet,
  'leaflet.js': siLeaflet,
  gis: siLeaflet,
  espressif: siEspressif,
  esp32: siEspressif,
  pandas: siPandas,
  mongodb: siMongodb,
  sqlite: siSqlite,
  postman: siPostman,
  'gemini api': siGooglegemini,
  gemini: siGooglegemini,
}

interface TechIconProps {
  name: string
  slug?: string
  className?: string
  size?: number
}

export function TechIcon({ name, slug, className = '', size = 16 }: TechIconProps) {
  const key = (slug || name).toLowerCase().trim()
  const icon = ICON_MAP[key]

  if (icon) {
    // Keep dark brand hexes readable on #050505 obsidian surfaces
    const rawHex = `#${icon.hex}`.toUpperCase()
    const lightOverrides: Record<string, string> = {
      '#000000': '#E4E4E7',
      '#181717': '#E4E4E7',
      '#013243': '#38BDF8',
      '#111F68': '#60A5FA',
      '#1C3C3C': '#34D399',
      '#150458': '#A78BFA',
      '#003B57': '#38BDF8',
      '#4479A1': '#60A5FA',
      '#00758F': '#60A5FA',
    }
    const fill = lightOverrides[rawHex] || rawHex

    return (
      <svg
        role="img"
        aria-label={name}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={`shrink-0 ${className}`}
        fill={fill}
      >
        <path d={icon.path} />
      </svg>
    )
  }

  // Fallback technical icons for domain tools without Simple Icons entries
  if (key.includes('yolo') || key.includes('ultralytics')) return <ScanSearch size={size} className={`text-[#22D3EE] shrink-0 ${className}`} />
  if (key.includes('vs code') || key.includes('visualstudiocode')) return <TerminalSquare size={size} className={`text-[#007ACC] shrink-0 ${className}`} />
  if (key.includes('sentinel')) return <Globe size={size} className={`text-[#2DD4BF] shrink-0 ${className}`} />
  if (key.includes('raster') || key.includes('shapely')) return <Radar size={size} className={`text-[#34D399] shrink-0 ${className}`} />
  if (key.includes('qubo') || key.includes('genetic')) return <Atom size={size} className={`text-[#34D399] shrink-0 ${className}`} />
  if (key.includes('gps')) return <Navigation size={size} className={`text-[#34D399] shrink-0 ${className}`} />
  if (key.includes('ir')) return <Radio size={size} className={`text-[#FB7185] shrink-0 ${className}`} />
  if (key.includes('ultrasonic')) return <Waves size={size} className={`text-[#22D3EE] shrink-0 ${className}`} />
  if (key.includes('antigravity')) return <Sparkles size={size} className={`text-[#8B5CF6] shrink-0 ${className}`} />
  if (key.includes('recharts') || key.includes('matplotlib') || key.includes('seaborn')) {
    return <Database size={size} className={`text-[#3B82F6] shrink-0 ${className}`} />
  }

  return <Cpu size={size} className={`text-[#A1A1AA] shrink-0 ${className}`} />
}
