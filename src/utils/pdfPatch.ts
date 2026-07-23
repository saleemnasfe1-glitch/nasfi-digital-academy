// Patch to prevent PDF/Canvas libraries from crashing on oklch() color values in CSS.
// Modern browsers compute Tailwind v4 colors as oklch(), which causes html2canvas/html2pdf to fail.
// This utility intercepts window.getComputedStyle and replaces any oklch() colors with standard rgb/rgba colors.

function oklchToRgb(l: number, c: number, h: number): { r: number; g: number; b: number } {
  // Hue to radians
  const hRad = (h * Math.PI) / 180;
  
  // OKLCH to OKLAB
  const labA = c * Math.cos(hRad);
  const labB = c * Math.sin(hRad);
  
  // OKLAB to LMS
  const l_ = l + 0.3963377774 * labA + 0.2158037573 * labB;
  const m_ = l - 0.1055613458 * labA - 0.0638541728 * labB;
  const s_ = l - 0.0894841775 * labA - 1.2914855480 * labB;
  
  // LMS to LMS linear (cube)
  const l_lin = l_ * l_ * l_;
  const m_lin = m_ * m_ * m_;
  const s_lin = s_ * s_ * s_;
  
  // LMS linear to Linear RGB
  const r_lin = 4.0767416621 * l_lin - 3.3077115913 * m_lin + 0.2309699292 * s_lin;
  const g_lin = -1.2684380046 * l_lin + 2.6097574011 * m_lin - 0.3413193965 * s_lin;
  const b_lin = -0.0041960863 * l_lin - 0.7034186147 * m_lin + 1.7076147010 * s_lin;
  
  // Linear RGB to sRGB (with gamma correction)
  const r = r_lin <= 0.0031308 ? 12.92 * r_lin : 1.055 * Math.pow(r_lin, 1 / 2.4) - 0.055;
  const g = g_lin <= 0.0031308 ? 12.92 * g_lin : 1.055 * Math.pow(g_lin, 1 / 2.4) - 0.055;
  const b = b_lin <= 0.0031308 ? 12.92 * b_lin : 1.055 * Math.pow(b_lin, 1 / 2.4) - 0.055;
  
  // Clamp and scale to 0-255
  return {
    r: Math.max(0, Math.min(255, Math.round(r * 255))),
    g: Math.max(0, Math.min(255, Math.round(g * 255))),
    b: Math.max(0, Math.min(255, Math.round(b * 255)))
  };
}

function parseAlpha(str: string): number {
  const cleaned = str.trim();
  if (cleaned.endsWith('%')) {
    return parseFloat(cleaned) / 100;
  }
  return parseFloat(cleaned);
}

export function convertOklchToRgb(str: string): string {
  if (!str || typeof str !== 'string' || !str.includes('oklch')) {
    return str;
  }
  
  // Replace oklch(...) matches
  // Matches oklch(L C H) or oklch(L C H / A) or oklch(L C H/A)
  return str.replace(/oklch\(([^)]+)\)/g, (match, content) => {
    try {
      const parts = content.trim().split(/\s+/);
      const l = parseFloat(parts[0]);
      const c = parseFloat(parts[1]);
      let hValStr = parts[2] || "0";
      
      let alpha = 1;
      
      // Check if alpha is after a slash, e.g. "oklch(0.627 0.265 152.727 / 0.5)"
      if (parts[3] === '/' && parts[4]) {
        alpha = parseAlpha(parts[4]);
      } else if (hValStr.includes('/')) {
        // e.g. "152.727/0.5" or "152.727/50%"
        const subparts = hValStr.split('/');
        hValStr = subparts[0];
        alpha = parseAlpha(subparts[1]);
      }
      
      const h = parseFloat(hValStr);
      
      const rgb = oklchToRgb(l, c, h);
      
      if (alpha < 1) {
        return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
      } else {
        return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
      }
    } catch (e) {
      // Fallback color (emerald green) if anything fails
      return 'rgb(16, 185, 129)';
    }
  });
}

// Global monkey-patch of getComputedStyle
if (typeof window !== 'undefined') {
  const originalGetComputedStyle = window.getComputedStyle;
  
  window.getComputedStyle = function (el: Element, pseudoElt?: string | null) {
    const style = originalGetComputedStyle(el, pseudoElt);
    
    return new Proxy(style, {
      get(target, prop) {
        // Intercept getPropertyValue method call
        if (prop === 'getPropertyValue') {
          return function (propertyName: string) {
            const val = target.getPropertyValue(propertyName);
            if (typeof val === 'string' && val.includes('oklch')) {
              return convertOklchToRgb(val);
            }
            return val;
          };
        }
        
        const value = Reflect.get(target, prop);
        
        // Intercept direct string accesses (e.g. style.backgroundColor, style.color)
        if (typeof value === 'string' && value.includes('oklch')) {
          return convertOklchToRgb(value);
        }
        
        if (typeof value === 'function') {
          return value.bind(target);
        }
        
        return value;
      }
    });
  };
}
