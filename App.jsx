import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Heart,
  Search,
  Globe2,
  X,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Volume2,
  MapPin,
} from 'lucide-react';

// 38 real countries with accurate coordinates & native "I Love You More" translations
const COUNTRIES = [
  { name: 'United States', flag: '🇺🇸', lat: 39.8, lon: -98.6, language: 'English', phrase: 'I love you more', transliteration: 'eye luv yoo mor', accent: '#38bdf8' },
  { name: 'Canada', flag: '🇨🇦', lat: 56.1, lon: -106.3, language: 'English / French', phrase: "I love you more / Je t'aime plus", transliteration: 'zhuh tem ploo', accent: '#fb7185' },
  { name: 'Mexico', flag: '🇲🇽', lat: 23.6, lon: -102.5, language: 'Spanish', phrase: 'Te amo más', transliteration: 'teh AH-moh mahs', accent: '#34d399' },
  { name: 'Brazil', flag: '🇧🇷', lat: -14.2, lon: -51.9, language: 'Portuguese', phrase: 'Eu te amo mais', transliteration: 'eh-oo teh AH-moh mah-ees', accent: '#34d399' },
  { name: 'Argentina', flag: '🇦🇷', lat: -38.4, lon: -63.6, language: 'Spanish', phrase: 'Te quiero más', transliteration: 'teh KYEH-roh mahs', accent: '#38bdf8' },
  { name: 'Colombia', flag: '🇨🇴', lat: 4.6, lon: -74.3, language: 'Spanish', phrase: 'Te amo mucho más', transliteration: 'teh AH-moh MOO-choh mahs', accent: '#fbbf24' },
  { name: 'Peru', flag: '🇵🇪', lat: -9.2, lon: -75.0, language: 'Spanish', phrase: 'Te quiero mucho más', transliteration: 'teh KYEH-roh MOO-choh mahs', accent: '#f43f5e' },
  { name: 'Chile', flag: '🇨🇱', lat: -35.7, lon: -71.5, language: 'Spanish', phrase: 'Te amo más aún', transliteration: 'teh AH-moh mahs ah-OON', accent: '#60a5fa' },
  { name: 'United Kingdom', flag: '🇬🇧', lat: 54.0, lon: -2.0, language: 'English', phrase: 'I love you more', transliteration: 'eye luv yoo mor', accent: '#60a5fa' },
  { name: 'France', flag: '🇫🇷', lat: 46.2, lon: 2.2, language: 'French', phrase: "Je t'aime davantage", transliteration: 'zhuh tem dah-vahn-TAHZH', accent: '#fb7185' },
  { name: 'Spain', flag: '🇪🇸', lat: 40.4, lon: -3.7, language: 'Spanish', phrase: 'Te quiero aún más', transliteration: 'teh KYEH-roh ah-OON mahs', accent: '#f43f5e' },
  { name: 'Portugal', flag: '🇵🇹', lat: 39.4, lon: -8.2, language: 'Portuguese', phrase: 'Amo-te mais', transliteration: 'AH-moo-teh mah-ees', accent: '#34d399' },
  { name: 'Germany', flag: '🇩🇪', lat: 51.1, lon: 10.4, language: 'German', phrase: 'Ich liebe dich mehr', transliteration: 'ikh LEE-buh dikh mehr', accent: '#fbbf24' },
  { name: 'Italy', flag: '🇮🇹', lat: 42.5, lon: 12.6, language: 'Italian', phrase: 'Ti amo di più', transliteration: 'tee AH-moh dee pyoo', accent: '#34d399' },
  { name: 'Netherlands', flag: '🇳🇱', lat: 52.1, lon: 5.3, language: 'Dutch', phrase: 'Ik hou meer van jou', transliteration: 'ik how mehr vahn yow', accent: '#fb923c' },
  { name: 'Sweden', flag: '🇸🇪', lat: 62.0, lon: 15.0, language: 'Swedish', phrase: 'Jag älskar dig mer', transliteration: 'yahg EL-skar day mehr', accent: '#38bdf8' },
  { name: 'Norway', flag: '🇳🇴', lat: 60.5, lon: 8.5, language: 'Norwegian', phrase: 'Jeg elsker deg mer', transliteration: 'yay EL-sker day mehr', accent: '#60a5fa' },
  { name: 'Finland', flag: '🇫🇮', lat: 64.0, lon: 26.0, language: 'Finnish', phrase: 'Rakastan sinua enemmän', transliteration: 'RAH-kahs-tahn SEE-noo-ah EH-nehm-mahn', accent: '#38bdf8' },
  { name: 'Poland', flag: '🇵🇱', lat: 51.9, lon: 19.1, language: 'Polish', phrase: 'Kocham cię bardziej', transliteration: 'KOH-hahm chyeh BAR-jay', accent: '#fb7185' },
  { name: 'Ukraine', flag: '🇺🇦', lat: 48.4, lon: 31.2, language: 'Ukrainian', phrase: 'Я люблю тебе більше', transliteration: 'Ya lyublyu tebe bilshe', accent: '#fbbf24' },
  { name: 'Greece', flag: '🇬🇷', lat: 39.1, lon: 21.8, language: 'Greek', phrase: "Σ' αγαπώ πιο πολύ", transliteration: "S'agapó pyo polý", accent: '#38bdf8' },
  { name: 'Turkey', flag: '🇹🇷', lat: 39.0, lon: 35.2, language: 'Turkish', phrase: 'Seni daha çok seviyorum', transliteration: 'SEH-nee DAH-hah chohk seh-vee-YOH-room', accent: '#f43f5e' },
  { name: 'Russia', flag: '🇷🇺', lat: 61.5, lon: 100.0, language: 'Russian', phrase: 'Я люблю тебя больше', transliteration: 'Ya lyublyu tebya bolshe', accent: '#60a5fa' },
  { name: 'Egypt', flag: '🇪🇬', lat: 26.8, lon: 30.8, language: 'Arabic', phrase: 'أحبك أكثر', transliteration: 'Uhibbuk akthar', accent: '#fbbf24' },
  { name: 'Morocco', flag: '🇲🇦', lat: 31.8, lon: -7.1, language: 'Arabic', phrase: 'كنبغيك كثر', transliteration: 'Kanbghik ktar', accent: '#f43f5e' },
  { name: 'Nigeria', flag: '🇳🇬', lat: 9.1, lon: 8.7, language: 'Yoruba', phrase: 'Mo nífẹ̀ẹ́ rẹ jù', transliteration: 'Moh NEE-feh reh joo', accent: '#34d399' },
  { name: 'Kenya', flag: '🇰🇪', lat: -0.02, lon: 37.9, language: 'Swahili', phrase: 'Nakupenda zaidi', transliteration: 'nah-koo-PEHN-dah zah-EE-dee', accent: '#34d399' },
  { name: 'South Africa', flag: '🇿🇦', lat: -30.6, lon: 22.9, language: 'Zulu', phrase: 'Ngiyakuthanda kakhulu', transliteration: 'ngee-yah-koo-TAHN-dah kah-KOO-loo', accent: '#fbbf24' },
  { name: 'Saudi Arabia', flag: '🇸🇦', lat: 23.9, lon: 45.1, language: 'Arabic', phrase: 'أحبك أكثر بكثير', transliteration: 'Uhibbuk akthar bikathir', accent: '#34d399' },
  { name: 'India', flag: '🇮🇳', lat: 20.6, lon: 78.9, language: 'Hindi', phrase: 'मैं तुमसे ज़्यादा प्यार करता हूँ', transliteration: 'Main tumse zyaada pyaar karta hoon', accent: '#fb923c' },
  { name: 'Pakistan', flag: '🇵🇰', lat: 30.4, lon: 69.3, language: 'Urdu', phrase: 'میں تم سے زیادہ پیار کرتا ہوں', transliteration: 'Main tum se zyada pyar karta hoon', accent: '#34d399' },
  { name: 'China', flag: '🇨🇳', lat: 35.8, lon: 104.2, language: 'Mandarin', phrase: '我更爱你', transliteration: 'Wǒ gèng ài nǐ', accent: '#fb7185' },
  { name: 'Japan', flag: '🇯🇵', lat: 36.2, lon: 138.3, language: 'Japanese', phrase: 'もっと愛してる', transliteration: 'Motto aishiteru', accent: '#f472b6' },
  { name: 'South Korea', flag: '🇰🇷', lat: 35.9, lon: 127.8, language: 'Korean', phrase: '더 사랑해', transliteration: 'Deo saranghae', accent: '#f472b6' },
  { name: 'Thailand', flag: '🇹🇭', lat: 15.9, lon: 100.9, language: 'Thai', phrase: 'ฉันรักคุณมากกว่า', transliteration: 'Chǎn rák khun mâak-gwàa', accent: '#c084fc' },
  { name: 'Vietnam', flag: '🇻🇳', lat: 14.1, lon: 108.3, language: 'Vietnamese', phrase: 'Anh yêu em nhiều hơn', transliteration: 'ahn yew ehm nyew hun', accent: '#fb7185' },
  { name: 'Indonesia', flag: '🇮🇩', lat: -0.8, lon: 113.9, language: 'Indonesian', phrase: 'Aku lebih mencintaimu', transliteration: 'ah-koo luh-bih mehn-chin-tai-moo', accent: '#fb923c' },
  { name: 'Philippines', flag: '🇵🇭', lat: 12.9, lon: 121.8, language: 'Tagalog', phrase: 'Mas mahal kita', transliteration: 'mahs mah-HAHL kee-TAH', accent: '#fbbf24' },
  { name: 'Australia', flag: '🇦🇺', lat: -25.3, lon: 133.8, language: 'English', phrase: 'I love you more, mate', transliteration: 'eye luv yoo mor', accent: '#38bdf8' },
  { name: 'New Zealand', flag: '🇳🇿', lat: -40.9, lon: 174.9, language: 'Māori', phrase: 'Nui ake taku aroha', transliteration: 'NOO-ee AH-keh TAH-koo ah-ROH-hah', accent: '#34d399' },
];

// Minimal offline fallback continent polygons [lon, lat] so real continents always render even without network
const FALLBACK_CONTINENTS = [
  // North America
  [[-168, 66], [-162, 70], [-140, 70], [-125, 71], [-95, 70], [-82, 66], [-78, 62], [-64, 60], [-55, 52], [-66, 44], [-70, 41], [-75, 35], [-81, 25], [-84, 30], [-94, 29], [-97, 22], [-90, 21], [-87, 15], [-83, 9], [-78, 8], [-82, 12], [-92, 15], [-105, 20], [-110, 25], [-117, 32], [-124, 42], [-125, 49], [-135, 57], [-152, 60], [-166, 60]],
  // Greenland
  [[-44, 60], [-36, 65], [-20, 70], [-18, 80], [-35, 83], [-56, 81], [-70, 76], [-54, 67]],
  // South America
  [[-78, 9], [-72, 12], [-62, 10], [-52, 4], [-40, -3], [-35, -7], [-39, -15], [-43, -23], [-52, -33], [-64, -41], [-68, -54], [-74, -52], [-73, -40], [-71, -24], [-77, -12], [-81, -4], [-78, 2]],
  // Europe
  [[-9, 37], [-9, 43], [-2, 48], [2, 51], [8, 54], [10, 58], [5, 62], [18, 69], [30, 70], [42, 66], [52, 68], [58, 55], [48, 45], [38, 45], [29, 41], [24, 37], [18, 41], [15, 38], [10, 44], [5, 43], [-4, 36]],
  // UK & Ireland
  [[-6, 50], [-5, 55], [-2, 58], [2, 53], [1, 51]],
  // Africa
  [[-17, 15], [-15, 28], [-6, 35], [10, 37], [15, 32], [25, 32], [33, 31], [42, 12], [51, 11], [42, -2], [40, -14], [35, -24], [28, -33], [18, -34], [14, -22], [12, -6], [8, 4], [-4, 5], [-12, 8]],
  // Madagascar
  [[44, -25], [47, -14], [50, -13], [49, -22], [46, -25]],
  // Asia
  [[27, 41], [40, 42], [48, 40], [58, 55], [60, 68], [85, 72], [115, 73], [145, 70], [170, 66], [160, 56], [142, 52], [135, 44], [128, 35], [122, 31], [118, 22], [109, 20], [104, 10], [98, 16], [90, 22], [80, 10], [74, 16], [66, 25], [56, 26], [48, 29], [43, 13], [35, 30], [32, 36]],
  // Japan
  [[130, 31], [136, 34], [141, 38], [145, 44], [140, 42], [134, 35]],
  // Indonesia / SE Asia Islands
  [[95, 5], [106, -6], [115, -8], [119, -4], [108, 2]],
  // Australia
  [[114, -22], [122, -17], [132, -12], [142, -11], [150, -22], [153, -28], [149, -37], [138, -35], [128, -32], [115, -34], [113, -26]],
  // New Zealand
  [[167, -46], [172, -41], [176, -37], [174, -41], [170, -45]],
  // Antarctica
  [[-180, -72], [-140, -74], [-90, -72], [-50, -68], [0, -70], [50, -68], [100, -67], [150, -68], [180, -72], [180, -89], [-180, -89]],
];

// Lightweight built-in TopoJSON decoder (zero external library needed)
function decodeTopoJson(topology, objectName) {
  const { transform, arcs, objects } = topology;
  const target = objects[objectName];
  if (!target || !arcs) return [];

  const scale = transform ? transform.scale : [1, 1];
  const translate = transform ? transform.translate : [0, 0];

  const decodedArcs = arcs.map((arc) => {
    let x = 0;
    let y = 0;
    return arc.map(([dx, dy]) => {
      x += dx;
      y += dy;
      return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
    });
  });

  const stitchArcs = (arcIndices) => {
    const coords = [];
    for (let i = 0; i < arcIndices.length; i++) {
      const idx = arcIndices[i];
      const arc = idx >= 0 ? decodedArcs[idx] : decodedArcs[~idx].slice().reverse();
      for (let j = i > 0 ? 1 : 0; j < arc.length; j++) {
        coords.push(arc[j]);
      }
    }
    return coords;
  };

  const polygons = [];
  const geometries = target.type === 'GeometryCollection' ? target.geometries : [target];

  for (const geom of geometries) {
    if (!geom || !geom.arcs) continue;
    if (geom.type === 'Polygon') {
      polygons.push(geom.arcs.map((ring) => stitchArcs(ring)));
    } else if (geom.type === 'MultiPolygon') {
      for (const poly of geom.arcs) {
        polygons.push(poly.map((ring) => stitchArcs(ring)));
      }
    }
  }
  return polygons;
}

// Convert lat/lon (degrees) to unit 3D sphere vector
function latLonToVec3(lat, lon) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return {
    x: -Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.sin(theta),
  };
}

// Rotate 3D point around Y then X
function rotatePoint(p, rotX, rotY) {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

// Generate deep-space starfield
function generateStars(count) {
  return Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() * 1.6 + 0.35,
    alpha: Math.random() * 0.65 + 0.2,
    speed: Math.random() * 1.8 + 0.4,
    phase: Math.random() * Math.PI * 2,
  }));
}

export default function App() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [hoveredCountry, setHoveredCountry] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCountryBar, setShowCountryBar] = useState(false);
  const [geoStatus, setGeoStatus] = useState('loading'); // 'loading' | 'live' | 'fallback'

  const stars = useMemo(() => generateStars(170), []);

  // Store precomputed 3D continent polygons in a ref for 60fps rendering
  const landPolygonsRef = useRef(
    FALLBACK_CONTINENTS.map((ring) => [ring.map(([lon, lat]) => latLonToVec3(lat, lon))])
  );

  // Precompute 3D country nodes
  const countryNodes = useMemo(
    () =>
      COUNTRIES.map((c) => ({
        ...c,
        vec: latLonToVec3(c.lat, c.lon),
      })),
    []
  );

  // Fetch real accurate world-atlas 110m TopoJSON borders
  useEffect(() => {
    let cancelled = false;
    fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((topology) => {
        if (cancelled) return;
        const decoded = decodeTopoJson(topology, 'countries');
        if (decoded && decoded.length > 0) {
          // Pre-project all [lon, lat] rings into unit 3D vectors once for buttery 60fps
          landPolygonsRef.current = decoded.map((rings) =>
            rings.map((ring) => ring.map(([lon, lat]) => latLonToVec3(lat, lon)))
          );
          setGeoStatus('live');
        } else {
          setGeoStatus('fallback');
        }
      })
      .catch(() => {
        if (!cancelled) setGeoStatus('fallback');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Animation & interaction state ref
  const stateRef = useRef({
    rotX: 0.34,
    rotY: -1.35,
    targetRotX: 0.34,
    targetRotY: -1.35,
    velX: 0,
    velY: 0,
    zoom: 1,
    targetZoom: 1,
    isDragging: false,
    lastMouseX: 0,
    lastMouseY: 0,
    mouseX: -9999,
    mouseY: -9999,
    hoveredId: null,
    time: 0,
    isPlaying: true,
    focusCountry: null,
  });

  useEffect(() => {
    stateRef.current.isPlaying = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    if (!stateRef.current.hoveredId && !stateRef.current.focusCountry) {
      stateRef.current.targetZoom = zoomLevel;
    }
  }, [zoomLevel]);

  const focusOnCountry = useCallback((country) => {
    if (!country) {
      stateRef.current.focusCountry = null;
      stateRef.current.targetZoom = zoomLevel;
      setSelectedCountry(null);
      return;
    }
    const vec = latLonToVec3(country.lat, country.lon);
    // Align target vector to face +Z toward the viewer
    const targetY = -Math.atan2(vec.x, vec.z);
    const horizDist = Math.sqrt(vec.x * vec.x + vec.z * vec.z);
    const targetX = Math.max(-1.15, Math.min(1.15, Math.atan2(vec.y, horizDist)));

    stateRef.current.targetRotY = targetY;
    stateRef.current.targetRotX = targetX;
    stateRef.current.targetZoom = 1.55;
    stateRef.current.focusCountry = country;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0;
    setSelectedCountry(country);
    setHoveredCountry(country);
  }, [zoomLevel]);

  const handleResetView = () => {
    stateRef.current.focusCountry = null;
    stateRef.current.hoveredId = null;
    stateRef.current.targetRotX = 0.34;
    stateRef.current.targetZoom = 1;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0;
    setZoomLevel(1);
    setSelectedCountry(null);
    setHoveredCountry(null);
    setIsPlaying(true);
  };

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.language.toLowerCase().includes(q) ||
        c.phrase.toLowerCase().includes(q) ||
        c.transliteration.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Main 60fps Canvas 3D Globe Rendering Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const drawRingPath = (ring, rotX, rotY, cx, cy, radius) => {
      let hasVisible = false;
      let started = false;
      for (let i = 0; i < ring.length; i++) {
        const rp = rotatePoint(ring[i], rotX, rotY);
        // Clamp back-hemisphere vertices to the globe rim smoothly for clean orthographic fills
        const x = rp.z < 0 ? rp.x / Math.max(0.001, Math.hypot(rp.x, rp.y)) : rp.x;
        const y = rp.z < 0 ? rp.y / Math.max(0.001, Math.hypot(rp.x, rp.y)) : rp.y;
        const sx = cx + x * radius;
        const sy = cy - y * radius;
        if (rp.z >= -0.04) hasVisible = true;
        if (!started) {
          ctx.moveTo(sx, sy);
          started = true;
        } else {
          ctx.lineTo(sx, sy);
        }
      }
      if (started) ctx.closePath();
      return hasVisible;
    };

    const render = () => {
      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const cx = width / 2;
      const cy = height / 2;
      const baseRadius = Math.min(width, height) * 0.355;
      const st = stateRef.current;

      st.time += 0.016;
      st.zoom += (st.targetZoom - st.zoom) * 0.07;
      const radius = baseRadius * st.zoom;

      // Update rotation
      if (!st.isDragging) {
        if (st.focusCountry) {
          let diffY = st.targetRotY - st.rotY;
          while (diffY > Math.PI) diffY -= Math.PI * 2;
          while (diffY < -Math.PI) diffY += Math.PI * 2;
          st.rotY += diffY * 0.065;
          st.rotX += (st.targetRotX - st.rotX) * 0.065;
        } else {
          st.rotY += st.velY;
          st.rotX += st.velX;
          st.velY *= 0.93;
          st.velX *= 0.93;
          if (st.isPlaying && !st.hoveredId) {
            st.rotY += 0.0024;
          }
          st.rotX = Math.max(-1.32, Math.min(1.32, st.rotX));
        }
      }

      // 1. Deep space backdrop
      const bgGrad = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, Math.max(width, height) * 0.85);
      bgGrad.addColorStop(0, '#0b142c');
      bgGrad.addColorStop(0.5, '#060a17');
      bgGrad.addColorStop(1, '#02040a');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Twinkling Starfield
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = ((s.x * width + st.rotY * 14) % width + width) % width;
        const sy = s.y * height;
        const tw = 0.6 + 0.4 * Math.sin(st.time * s.speed + s.phase);
        ctx.fillStyle = `rgba(226, 232, 240, ${(s.alpha * tw).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Outer Fresnel atmospheric glow halo
      const haloGrad = ctx.createRadialGradient(cx, cy, radius * 0.88, cx, cy, radius * 1.38);
      haloGrad.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
      haloGrad.addColorStop(0.32, 'rgba(14, 165, 233, 0.16)');
      haloGrad.addColorStop(0.65, 'rgba(244, 114, 182, 0.06)');
      haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.38, 0, Math.PI * 2);
      ctx.fill();

      // 4. Clip to Earth sphere for oceans, graticule, and continents
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Rich realistic deep ocean gradient
      const oceanGrad = ctx.createRadialGradient(
        cx - radius * 0.32,
        cy - radius * 0.28,
        radius * 0.08,
        cx,
        cy,
        radius * 1.05
      );
      oceanGrad.addColorStop(0, '#0f3c6e');
      oceanGrad.addColorStop(0.45, '#0a2548');
      oceanGrad.addColorStop(0.85, '#06152e');
      oceanGrad.addColorStop(1, '#040d1d');
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // Subtle latitude & longitude graticule lines
      ctx.lineWidth = 0.65;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const rp = rotatePoint(latLonToVec3(lat, lon), st.rotX, st.rotY);
          if (rp.z >= 0) {
            const sx = cx + rp.x * radius;
            const sy = cy - rp.y * radius;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = lat === 0 ? 'rgba(56, 189, 248, 0.22)' : 'rgba(125, 211, 252, 0.11)';
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -90; lat <= 90; lat += 6) {
          const rp = rotatePoint(latLonToVec3(lat, lon), st.rotX, st.rotY);
          if (rp.z >= 0) {
            const sx = cx + rp.x * radius;
            const sy = cy - rp.y * radius;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.10)';
        ctx.stroke();
      }

      // 5. Render REAL world continents & country outlines
      const polygons = landPolygonsRef.current;
      const landFillGrad = ctx.createRadialGradient(
        cx - radius * 0.25,
        cy - radius * 0.25,
        radius * 0.05,
        cx,
        cy,
        radius
      );
      landFillGrad.addColorStop(0, '#1e4e4a'); // emerald-teal sunlit continent
      landFillGrad.addColorStop(0.55, '#133a44');
      landFillGrad.addColorStop(1, '#0b222c');

      ctx.fillStyle = landFillGrad;
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.42)';
      ctx.lineWidth = 0.75;

      for (let p = 0; p < polygons.length; p++) {
        const rings = polygons[p];
        ctx.beginPath();
        let visible = false;
        for (let r = 0; r < rings.length; r++) {
          if (drawRingPath(rings[r], st.rotX, st.rotY, cx, cy, radius)) {
            visible = true;
          }
        }
        if (visible) {
          ctx.fill('evenodd');
          ctx.stroke();
        }
      }

      // Soft inner shadow + sunlit rim shading on Earth sphere
      const shadeGrad = ctx.createRadialGradient(
        cx - radius * 0.35,
        cy - radius * 0.32,
        radius * 0.2,
        cx,
        cy,
        radius
      );
      shadeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
      shadeGrad.addColorStop(0.7, 'rgba(0, 0, 0, 0)');
      shadeGrad.addColorStop(1, 'rgba(2, 6, 23, 0.62)');
      ctx.fillStyle = shadeGrad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      ctx.restore(); // End sphere clip

      // Crisp illuminated atmosphere rim ring
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.42)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // 6. Project & Hit-Test Country Translations directly on landmasses
      const projectedCountries = countryNodes.map((c) => {
        const rp = rotatePoint(c.vec, st.rotX, st.rotY);
        const sx = cx + rp.x * radius;
        const sy = cy - rp.y * radius;
        const dist = Math.hypot(st.mouseX - sx, st.mouseY - sy);
        return { ...c, rz: rp.z, sx, sy, dist };
      });

      projectedCountries.sort((a, b) => a.rz - b.rz);

      let closestHover = null;
      let minDist = 42;
      if (!st.isDragging) {
        for (let i = projectedCountries.length - 1; i >= 0; i--) {
          const c = projectedCountries[i];
          if (c.rz > 0.06 && c.dist < minDist) {
            minDist = c.dist;
            closestHover = c;
          }
        }
      }

      if (closestHover) {
        if (st.hoveredId !== closestHover.name) {
          st.hoveredId = closestHover.name;
          st.targetZoom = Math.max(zoomLevel, 1.46);
          setHoveredCountry(closestHover);
        }
        canvas.style.cursor = 'pointer';
      } else {
        if (st.hoveredId !== null) {
          st.hoveredId = null;
          if (!st.focusCountry) {
            st.targetZoom = zoomLevel;
            setHoveredCountry(null);
          } else {
            setHoveredCountry(st.focusCountry);
          }
        }
        canvas.style.cursor = st.isDragging ? 'grabbing' : 'grab';
      }

      // 7. Render localized "I Love You More" labels right on the continents
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < projectedCountries.length; i++) {
        const c = projectedCountries[i];
        if (c.rz < 0.02) continue;

        const isActive =
          st.hoveredId === c.name || (st.focusCountry && st.focusCountry.name === c.name);
        const alpha = isActive ? 1 : Math.min(1, 0.25 + Math.pow(c.rz, 1.15) * 0.85);

        // Glowing marker pulse ring
        if (isActive || c.rz > 0.25) {
          const pulseR = isActive
            ? 15 + Math.sin(st.time * 6) * 5
            : 5 + Math.sin(st.time * 2.4 + i) * 1.8;
          ctx.beginPath();
          ctx.arc(c.sx, c.sy, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = isActive
            ? 'rgba(253, 224, 71, 0.92)'
            : `rgba(244, 114, 182, ${(alpha * 0.45).toFixed(2)})`;
          ctx.lineWidth = isActive ? 2 : 0.9;
          ctx.stroke();
        }

        // Core country dot
        ctx.beginPath();
        ctx.arc(c.sx, c.sy, isActive ? 5 : 2.8, 0, Math.PI * 2);
        ctx.fillStyle = isActive ? '#fde047' : c.accent;
        ctx.shadowColor = isActive ? '#fde047' : c.accent;
        ctx.shadowBlur = isActive ? 16 : 6;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Native language "I Love You More" printed directly onto the continent surface
        if (c.rz > 0.14 || isActive) {
          const fontSize = isActive
            ? 13
            : Math.max(8.5, Math.min(11.5, 8.2 + c.rz * 3.2 * Math.min(st.zoom, 1.25)));
          ctx.font = isActive
            ? `700 ${fontSize}px "Inter", system-ui, sans-serif`
            : `600 ${fontSize.toFixed(1)}px "Inter", system-ui, sans-serif`;

          const text = isActive ? `${c.flag} ${c.phrase}` : c.phrase;
          const metrics = ctx.measureText(text);
          const padX = isActive ? 10 : 6;
          const pillW = metrics.width + padX * 2;
          const pillH = isActive ? 24 : 17;
          const pillY = c.sy - (isActive ? 22 : 12);

          ctx.fillStyle = isActive
            ? 'rgba(15, 23, 42, 0.94)'
            : `rgba(4, 13, 29, ${(alpha * 0.62).toFixed(2)})`;
          ctx.beginPath();
          ctx.roundRect(c.sx - pillW / 2, pillY - pillH / 2, pillW, pillH, 999);
          ctx.fill();

          if (isActive) {
            ctx.strokeStyle = 'rgba(253, 224, 71, 0.78)';
            ctx.lineWidth = 1.1;
            ctx.stroke();
          } else {
            ctx.strokeStyle = `rgba(125, 211, 252, ${(alpha * 0.22).toFixed(2)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }

          ctx.fillStyle = isActive ? '#fef08a' : `rgba(248, 250, 252, ${alpha.toFixed(2)})`;
          ctx.fillText(text, c.sx, pillY + 0.5);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [stars, countryNodes, zoomLevel]);

  // Pointer & Touch drag-to-orbit handlers
  const handlePointerDown = (e) => {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    stateRef.current.isDragging = true;
    stateRef.current.focusCountry = null;
    stateRef.current.lastMouseX = clientX;
    stateRef.current.lastMouseY = clientY;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0;
    setSelectedCountry(null);
  };

  const handlePointerMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    stateRef.current.mouseX = clientX - rect.left;
    stateRef.current.mouseY = clientY - rect.top;

    if (stateRef.current.isDragging) {
      const dx = clientX - stateRef.current.lastMouseX;
      const dy = clientY - stateRef.current.lastMouseY;
      stateRef.current.rotY += dx * 0.0062;
      stateRef.current.rotX += dy * 0.0062;
      stateRef.current.velY = dx * 0.0012;
      stateRef.current.velX = dy * 0.0012;
      stateRef.current.lastMouseX = clientX;
      stateRef.current.lastMouseY = clientY;
    }
  };

  const handlePointerUp = () => {
    stateRef.current.isDragging = false;
  };

  const handlePointerLeave = () => {
    stateRef.current.isDragging = false;
    stateRef.current.mouseX = -9999;
    stateRef.current.mouseY = -9999;
  };

  const handleClick = () => {
    if (hoveredCountry && !stateRef.current.isDragging) {
      focusOnCountry(hoveredCountry);
    }
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoomLevel((z) => {
      const next = Math.max(0.75, Math.min(1.85, +(z + delta).toFixed(2)));
      stateRef.current.targetZoom = next;
      stateRef.current.focusCountry = null;
      return next;
    });
  };

  const activeCardCountry = hoveredCountry || selectedCountry;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-[#02040a] text-slate-100 select-none font-sans"
    >
      {/* Interactive 3D Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block touch-none"
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerLeave}
        onClick={handleClick}
        onWheel={handleWheel}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
      />

      {/* Minimal Floating Top Title */}
      <div className="pointer-events-none absolute top-5 left-5 sm:top-7 sm:left-7 z-20 flex flex-col gap-1">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-full bg-rose-500/15 border border-rose-400/35 shadow-[0_0_20px_rgba(244,114,182,0.3)] backdrop-blur-md">
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg sm:text-2xl font-bold tracking-tight bg-gradient-to-r from-sky-200 via-rose-200 to-amber-200 bg-clip-text text-transparent">
              Earth of Love — I Love You More
            </h1>
            <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-400">
              <span>Hover any country to zoom &amp; translate</span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-300/80">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    geoStatus === 'live' ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
                {geoStatus === 'live' ? '110m World Atlas' : geoStatus === 'loading' ? 'Loading map…' : 'Offline Map'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Hover / Selected Country Glassmorphic Translation Card */}
      {activeCardCountry && (
        <div className="pointer-events-auto fixed left-1/2 -translate-x-1/2 bottom-20 sm:bottom-24 z-30 w-[92%] max-w-md transition-all duration-200">
          <div className="relative overflow-hidden rounded-2xl bg-slate-950/88 border border-amber-300/40 p-4 sm:p-5 backdrop-blur-xl shadow-[0_0_50px_rgba(56,189,248,0.18)]">
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-rose-500/20 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full bg-sky-500/20 blur-2xl pointer-events-none" />

            <div className="relative flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center flex-wrap gap-1.5 text-xs font-medium text-sky-300">
                  <span className="text-lg leading-none">{activeCardCountry.flag}</span>
                  <span className="uppercase tracking-wider">{activeCardCountry.name}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-300">{activeCardCountry.language}</span>
                </div>
                <div className="mt-2 text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug drop-shadow">
                  {activeCardCountry.phrase}
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm text-amber-200/90 italic">
                  <Volume2 className="w-3.5 h-3.5 text-amber-300/80 shrink-0" />
                  <span>“{activeCardCountry.transliteration}”</span>
                </div>
              </div>

              {selectedCountry ? (
                <button
                  onClick={() => focusOnCountry(null)}
                  title="Release focus & resume rotation"
                  className="p-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <Sparkles className="w-5 h-5 text-amber-300 shrink-0 mt-1" />
              )}
            </div>

            <div className="relative mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
              <span className="flex items-center gap-1.5 text-rose-300 font-medium">
                <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
                I Love You More
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <MapPin className="w-3 h-3" />
                {activeCardCountry.lat.toFixed(1)}°, {activeCardCountry.lon.toFixed(1)}°
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Sleek Bottom Control Bar */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full bg-slate-900/80 border border-slate-700/70 backdrop-blur-xl shadow-2xl">
        <button
          onClick={() => setIsPlaying((p) => !p)}
          title={isPlaying ? 'Pause Rotation' : 'Resume Rotation'}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700 border border-slate-600/50 text-xs font-medium text-slate-200 transition-all active:scale-95"
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 text-sky-300" />
          ) : (
            <Play className="w-3.5 h-3.5 text-emerald-300" />
          )}
          <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
        </button>

        <div className="h-4 w-px bg-slate-700/80" />

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const next = Math.max(0.75, +(zoomLevel - 0.15).toFixed(2));
              setZoomLevel(next);
              stateRef.current.focusCountry = null;
            }}
            className="text-slate-400 hover:text-sky-300 transition-colors"
            aria-label="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <input
            type="range"
            min="0.75"
            max="1.85"
            step="0.05"
            value={zoomLevel}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setZoomLevel(val);
              stateRef.current.focusCountry = null;
            }}
            className="w-20 sm:w-28 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-400"
          />
          <button
            onClick={() => {
              const next = Math.min(1.85, +(zoomLevel + 0.15).toFixed(2));
              setZoomLevel(next);
              stateRef.current.focusCountry = null;
            }}
            className="text-slate-400 hover:text-sky-300 transition-colors"
            aria-label="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="h-4 w-px bg-slate-700/80" />

        <button
          onClick={() => setShowCountryBar((s) => !s)}
          title="Search & Jump to Country"
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-medium transition-all active:scale-95 ${
            showCountryBar
              ? 'bg-rose-500/25 border-rose-400/60 text-rose-100'
              : 'bg-slate-800/80 hover:bg-slate-700 border-slate-600/50 text-slate-200'
          }`}
        >
          <Globe2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Countries ({COUNTRIES.length})</span>
        </button>

        <button
          onClick={handleResetView}
          title="Reset View"
          className="p-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700 border border-slate-600/50 text-slate-300 hover:text-amber-200 transition-all active:scale-95"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Quick-Jump Searchable Countries Drawer */}
      {showCountryBar && (
        <div className="absolute top-20 right-5 sm:right-7 z-30 w-80 max-h-[68vh] flex flex-col rounded-2xl bg-slate-950/92 border border-slate-700/80 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="p-3 border-b border-slate-800 flex items-center gap-2">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search country, language, or phrase..."
              className="w-full bg-transparent text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
            />
            <button
              onClick={() => setShowCountryBar(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-y-auto p-2 flex flex-col gap-1">
            {filteredCountries.map((c) => {
              const isSelected = selectedCountry?.name === c.name;
              return (
                <button
                  key={c.name}
                  onClick={() => focusOnCountry(c)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-all ${
                    isSelected
                      ? 'bg-rose-500/20 border border-rose-400/50 text-white'
                      : 'hover:bg-slate-800/80 text-slate-300 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base shrink-0">{c.flag}</span>
                    <div className="min-w-0">
                      <div className="text-xs font-medium truncate">{c.name}</div>
                      <div className="text-[10px] text-slate-400 truncate">{c.language}</div>
                    </div>
                  </div>
                  <span className="text-[11px] text-amber-200/90 font-medium text-right max-w-[130px] truncate">
                    {c.phrase}
                  </span>
                </button>
              );
            })}
            {filteredCountries.length === 0 && (
              <div className="py-6 text-center text-xs text-slate-500">
                No matching countries found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}