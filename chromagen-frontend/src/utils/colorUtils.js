// Color utility functions
export const hexToRgb = (hex) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
};

export const rgbToHex = (r, g, b) => {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

export const hexToHsl = (hex) => {
  let { r, g, b } = hexToRgb(hex);
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
};

// Calculate luminance for contrast checking
export const getLuminance = (hex) => {
  const { r, g, b } = hexToRgb(hex);
  const [rs, gs, bs] = [r, g, b].map(c => {
    c /= 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

// Calculate contrast ratio between two colors
export const getContrastRatio = (hex1, hex2) => {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
};

// Check WCAG compliance
export const isWCAGCompliant = (foreground, background) => {
  const contrast = getContrastRatio(foreground, background);
  return {
    AA: contrast >= 4.5,
    AAA: contrast >= 7,
    contrast: Math.round(contrast * 100) / 100
  };
};

// Generate AI-inspired palette based on prompt
export const generateAIPalette = async (prompt) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  const prompts = {
    'ocean': ['#006994', '#0582CA', '#4FB3D9', '#7DB8DE', '#A9D6E5'],
    'sunset': ['#FF6B35', '#F7931E', '#FFD23F', '#FFAB00', '#FF8500'],
    'forest': ['#2D5016', '#4F7942', '#8FBC8F', '#C8E6C9', '#E8F5E8'],
    'tech': ['#0F172A', '#1E293B', '#334155', '#64748B', '#94A3B8'],
    'vibrant': ['#FF0080', '#FF4040', '#FF8000', '#FFFF00', '#80FF00'],
    'minimal': ['#FFFFFF', '#F8FAFC', '#E2E8F0', '#94A3B8', '#475569'],
    'warm': ['#FEF3C7', '#FCD34D', '#F59E0B', '#D97706', '#92400E'],
    'cool': ['#DBEAFE', '#93C5FD', '#3B82F6', '#1D4ED8', '#1E3A8A'],
    'corporate': ['#1F2937', '#374151', '#6B7280', '#9CA3AF', '#D1D5DB'],
    'pastel': ['#FCE4EC', '#E1BEE7', '#C5CAE9', '#BBDEFB', '#B2DFDB'],
    'modern': ['#0F172A', '#6366F1', '#8B5CF6', '#EC4899', '#F59E0B'],
    'professional': ['#1E40AF', '#3B82F6', '#60A5FA', '#93C5FD', '#DBEAFE'],
    'bold': ['#DC2626', '#EA580C', '#D97706', '#65A30D', '#059669']
  };

  const lowerPrompt = prompt.toLowerCase();
  
  // Find matching palette based on keywords
  for (const [key, colors] of Object.entries(prompts)) {
    if (lowerPrompt.includes(key) || 
        (key === 'tech' && (lowerPrompt.includes('modern') || lowerPrompt.includes('startup'))) ||
        (key === 'minimal' && (lowerPrompt.includes('clean') || lowerPrompt.includes('simple'))) ||
        (key === 'warm' && (lowerPrompt.includes('cozy') || lowerPrompt.includes('comfortable'))) ||
        (key === 'cool' && (lowerPrompt.includes('calm') || lowerPrompt.includes('peaceful')))) {
      return colors;
    }
  }

  // Generate random palette if no match found
  const colorSchemes = Object.values(prompts);
  return colorSchemes[Math.floor(Math.random() * colorSchemes.length)];
};

// Extract colors from uploaded image (mock implementation)
export const extractColorsFromImage = async (imageFile) => {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 3000));

  // Mock extracted palettes based on common image types
  const mockPalettes = [
    ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'], // Vibrant nature
    ['#6C5CE7', '#A29BFE', '#74B9FF', '#81ECEC', '#00B894'], // Cool blues/purples
    ['#FDCB6E', '#E17055', '#D63031', '#74B9FF', '#0984E3'], // Warm sunset
    ['#00B894', '#00CEC9', '#55A3FF', '#6C5CE7', '#A29BFE'], // Ocean vibes
    ['#FF7675', '#FDCB6E', '#6C5CE7', '#74B9FF', '#00B894'], // Mixed bright
    ['#2D3436', '#636E72', '#74B9FF', '#0984E3', '#00B894'], // Dark with accent
    ['#F39C12', '#E67E22', '#D35400', '#E74C3C', '#C0392B']  // Autumn colors
  ];

  return mockPalettes[Math.floor(Math.random() * mockPalettes.length)];
};

// Color blindness simulation
export const simulateColorBlindness = (color, type) => {
  const { r, g, b } = hexToRgb(color);
  
  let newR, newG, newB;
  
  switch (type) {
    case 'deuteranopia': // Green-blind
      newR = 0.625 * r + 0.375 * g;
      newG = 0.7 * r + 0.3 * g;
      newB = b;
      break;
    case 'protanopia': // Red-blind
      newR = 0.567 * r + 0.433 * g;
      newG = 0.558 * r + 0.442 * g;
      newB = 0.242 * g + 0.758 * b;
      break;
    case 'tritanopia': // Blue-blind
      newR = 0.95 * r + 0.05 * g;
      newG = 0.433 * g + 0.567 * b;
      newB = 0.475 * g + 0.525 * b;
      break;
    default:
      return color;
  }

  return rgbToHex(
    Math.round(Math.max(0, Math.min(255, newR))),
    Math.round(Math.max(0, Math.min(255, newG))),
    Math.round(Math.max(0, Math.min(255, newB)))
  );
};

// Export palette in different formats
export const exportPalette = (palette, format, name) => {
  switch (format) {
    case 'css':
      return `:root {\n${palette.map((color, i) => `  --color-${i + 1}: ${color};`).join('\n')}\n}`;
    case 'json':
      return JSON.stringify({ name, colors: palette }, null, 2);
    case 'scss':
      return `$${name.toLowerCase().replace(/\s+/g, '-')}: (\n${palette.map((color, i) => `  ${i + 1}: ${color}`).join(',\n')}\n);`;
    case 'tailwind':
      return `module.exports = {\n  theme: {\n    colors: {\n${palette.map((color, i) => `      'custom-${i + 1}': '${color}',`).join('\n')}\n    }\n  }\n}`;
    default:
      return palette.join('\n');
  }
};

// Sample prompts for inspiration
export const SAMPLE_PROMPTS = [
  "Bold and vibrant tech theme",
  "Calming ocean breeze colors",
  "Warm autumn leaves",
  "Modern minimalist design",
  "Retro 80s neon aesthetic",
  "Professional corporate branding",
  "Playful children's app colors",
  "Dark mode interface theme",
  "Sunset gradient vibes",
  "Forest canopy green tones"
];
