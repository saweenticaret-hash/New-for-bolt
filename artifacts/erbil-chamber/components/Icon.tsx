import React from 'react';
import { Circle, Line, Path, Polyline, Rect, Svg } from 'react-native-svg';

type IconProps = {
  name: string;
  size?: number;
  color?: string;
  style?: any;
};

const strokeProps = {
  fill: 'none' as const,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function normalize(name: string) {
  return name
    .toLowerCase()
    .replace(/-(outline|sharp)$/, '')
    .replace('logo-', '');
}

/**
 * A small, font-free icon set for Expo Go. The previous Ionicons implementation
 * depended on a TTF font that was intermittently not rendered by Android Expo Go.
 */
export function Ionicons({ name, size = 24, color = '#000', style }: IconProps) {
  const key = normalize(name);
  const outline = name.includes('outline');
  const fill = outline ? 'none' : color;
  const stroke = color;

  let content: React.ReactNode;

  switch (key) {
    case 'home':
    case 'house':
      content = (
        <>
          <Path d="M3 10.5 12 3l9 7.5" {...strokeProps} stroke={stroke} strokeWidth={2} />
          <Path d="M5.5 9.5V21h13V9.5M9.5 21v-6h5v6" {...strokeProps} stroke={stroke} strokeWidth={2} />
        </>
      );
      break;
    case 'business':
    case 'building':
    case 'building.2':
      content = (
        <>
          <Rect x="4" y="4" width="16" height="17" rx="1" {...strokeProps} stroke={stroke} strokeWidth={2} />
          <Line x1="8" y1="8" x2="8" y2="10" stroke={stroke} strokeWidth={2} />
          <Line x1="12" y1="8" x2="12" y2="10" stroke={stroke} strokeWidth={2} />
          <Line x1="16" y1="8" x2="16" y2="10" stroke={stroke} strokeWidth={2} />
          <Line x1="8" y1="13" x2="8" y2="15" stroke={stroke} strokeWidth={2} />
          <Line x1="12" y1="13" x2="12" y2="15" stroke={stroke} strokeWidth={2} />
          <Line x1="16" y1="13" x2="16" y2="15" stroke={stroke} strokeWidth={2} />
          <Path d="M10 21v-3h4v3" {...strokeProps} stroke={stroke} strokeWidth={2} />
        </>
      );
      break;
    case 'trending':
    case 'trending-up':
    case 'trending-down':
    case 'analytics':
    case 'chart.line.uptrend.xyaxis':
      content = (
        <>
          <Path d="M4 17 9 12l3 3 7-8" {...strokeProps} stroke={stroke} strokeWidth={2} />
          <Path d="M15 7h4v4" {...strokeProps} stroke={stroke} strokeWidth={2} />
        </>
      );
      break;
    case 'calendar':
      content = (
        <>
          <Rect x="4" y="5" width="16" height="15" rx="2" {...strokeProps} stroke={stroke} strokeWidth={2} />
          <Line x1="8" y1="3" x2="8" y2="7" stroke={stroke} strokeWidth={2} />
          <Line x1="16" y1="3" x2="16" y2="7" stroke={stroke} strokeWidth={2} />
          <Line x1="4" y1="10" x2="20" y2="10" stroke={stroke} strokeWidth={2} />
          <Circle cx="9" cy="14" r="1" fill={color} />
          <Circle cx="15" cy="14" r="1" fill={color} />
        </>
      );
      break;
    case 'grid':
    case 'apps':
      content = (
        <>
          {[4, 10, 16].flatMap((x) =>
            [4, 10, 16].map((y) => <Rect key={`${x}-${y}`} x={x} y={y} width="4" height="4" rx="1" fill={fill} stroke={stroke} strokeWidth={1.5} />),
          )}
        </>
      );
      break;
    case 'sparkles':
      content = (
        <>
          <Path d="m12 3 1.3 4.7L18 9l-4.7 1.3L12 15l-1.3-4.7L6 9l4.7-1.3L12 3Z" {...strokeProps} stroke={stroke} strokeWidth={1.7} />
          <Path d="m19 14 .7 2.3L22 17l-2.3.7L19 20l-.7-2.3L16 17l2.3-.7L19 14ZM5 15l.6 1.8L7.5 17l-1.9.7L5 19.5l-.6-1.8-1.9-.7 1.9-.7L5 15Z" {...strokeProps} stroke={stroke} strokeWidth={1.5} />
        </>
      );
      break;
    case 'arrow-back':
      content = <Path d="M19 12H5M11 6l-6 6 6 6" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'arrow-forward':
      content = <Path d="M5 12h14M13 6l6 6-6 6" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'arrow-forward-circle':
      content = (
        <>
          <Circle cx="12" cy="12" r="9" {...strokeProps} stroke={stroke} strokeWidth={2} />
          <Path d="M8 12h8M12 8l4 4-4 4" {...strokeProps} stroke={stroke} strokeWidth={2} />
        </>
      );
      break;
    case 'chevron-forward':
      content = <Path d="m9 5 7 7-7 7" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'checkmark-circle':
    case 'checkmark-circle-outline':
      content = (
        <>
          <Circle cx="12" cy="12" r="9" {...strokeProps} stroke={stroke} strokeWidth={2} />
          <Path d="m8 12 2.5 2.5L16 9" {...strokeProps} stroke={stroke} strokeWidth={2} />
        </>
      );
      break;
    case 'close-circle':
      content = (
        <>
          <Circle cx="12" cy="12" r="9" {...strokeProps} stroke={stroke} strokeWidth={2} />
          <Line x1="9" y1="9" x2="15" y2="15" stroke={stroke} strokeWidth={2} />
          <Line x1="15" y1="9" x2="9" y2="15" stroke={stroke} strokeWidth={2} />
        </>
      );
      break;
    case 'notifications':
    case 'alarm':
      content = (
        <>
          <Path d="M18 10a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 22h4" {...strokeProps} stroke={stroke} strokeWidth={2} />
        </>
      );
      break;
    case 'shield':
    case 'shield-checkmark':
    case 'shield-outline':
      content = (
        <>
          <Path d="M12 3 20 6v5c0 5-3.3 8.5-8 10-4.7-1.5-8-5-8-10V6l8-3Z" {...strokeProps} fill={fill} stroke={stroke} strokeWidth={2} />
          <Path d="m8.5 12 2.2 2.2 4.8-5" {...strokeProps} stroke={stroke} strokeWidth={2} />
        </>
      );
      break;
    case 'star':
      content = <Path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" {...strokeProps} fill={fill} stroke={stroke} strokeWidth={1.7} />;
      break;
    case 'diamond':
      content = <Path d="m12 3 7 7-7 11-7-11 7-7Z" {...strokeProps} fill={fill} stroke={stroke} strokeWidth={2} />;
      break;
    case 'swap':
    case 'swap-horizontal':
      content = (
        <>
          <Path d="M7 7h11l-3-3M17 17H6l3 3" {...strokeProps} stroke={stroke} strokeWidth={2} />
          <Path d="M18 7 15 10M6 17l3-3" {...strokeProps} stroke={stroke} strokeWidth={2} />
        </>
      );
      break;
    case 'water':
    case 'rainy':
      content = <Path d="M12 3S6 10 6 14a6 6 0 0 0 12 0c0-4-6-11-6-11Z" {...strokeProps} fill={fill} stroke={stroke} strokeWidth={2} />;
      break;
    case 'flame':
      content = <Path d="M13 3c1 4-2 5-2 8 0 1.2.8 2.2 2 2.2 1.5 0 2.5-1.2 2.5-3.2 2.3 2 3.5 4.3 3.5 6.2A7 7 0 0 1 12 23a7 7 0 0 1-7-7c0-3.4 2.2-6.2 5.5-9.5.2 2.3.8 3.7 1.7 4.5C12.8 8.5 13.6 6.3 13 3Z" {...strokeProps} fill={fill} stroke={stroke} strokeWidth={1.8} />;
      break;
    case 'construct':
    case 'cog':
      content = (
        <>
          <Circle cx="12" cy="12" r="3" {...strokeProps} stroke={stroke} strokeWidth={2} />
          <Path d="m19.4 15 .1.1-1.8 3.1-.2-.1a2 2 0 0 0-2.2 0l-.2.1-1.8-3.1.1-.1a2 2 0 0 0 0-2.2l-.1-.1 1.8-3.1.2.1a2 2 0 0 0 2.2 0l.2-.1 1.8 3.1-.1.1a2 2 0 0 0 0 2.2ZM4.6 9l-.1-.1 1.8-3.1.2.1a2 2 0 0 0 2.2 0l.2-.1 1.8 3.1-.1.1a2 2 0 0 0 0 2.2l.1.1-1.8 3.1-.2-.1a2 2 0 0 0-2.2 0l-.2.1-1.8-3.1.1-.1a2 2 0 0 0 0-2.2Z" {...strokeProps} stroke={stroke} strokeWidth={1.5} />
        </>
      );
      break;
    case 'cube':
      content = <Path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 0v9m8-4.5-8 4.5m-8-4.5 8 4.5" {...strokeProps} stroke={stroke} strokeWidth={1.8} />;
      break;
    case 'restaurant':
      content = (
        <>
          <Path d="M6 3v8M3 3v5a3 3 0 0 0 6 0V3M6 11v10M16 3v18M16 3c3 2 3 6 0 8" {...strokeProps} stroke={stroke} strokeWidth={2} />
        </>
      );
      break;
    case 'medical':
    case 'medkit':
      content = <Path d="M4 8h16v12H4zM8 8V5h8v3M8 14h8M12 11v6" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'laptop':
      content = <Path d="M5 5h14v10H5zM3 19h18M8 19h8" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'bed':
      content = <Path d="M4 18V7M4 14h16v4M8 14V9h4a3 3 0 0 1 3 3v2M20 14v4" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'car':
      content = <Path d="m5 16 1.5-6h11L19 16M4 16h16v3H4zM7 19v2M17 19v2M7 14h.1M17 14h.1" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'newspaper':
      content = <Path d="M4 5h16v15H4zM8 9h8M8 13h8M8 17h4" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'document-text':
      content = <Path d="M6 3h8l4 4v14H6zM14 3v5h4M9 13h6M9 17h6" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'briefcase':
      content = <Path d="M4 8h16v12H4zM8 8V5h8v3M4 13h16M10 13v2h4v-2" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'arrow':
      content = <Path d="M5 12h14M13 6l6 6-6 6" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'search':
      content = <><Circle cx="10.5" cy="10.5" r="6.5" {...strokeProps} stroke={stroke} strokeWidth={2} /><Path d="m16 16 5 5" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'options':
    case 'filter':
      content = (
        <>
          <Line x1="4" y1="7" x2="20" y2="7" stroke={stroke} strokeWidth={2} />
          <Line x1="4" y1="12" x2="20" y2="12" stroke={stroke} strokeWidth={2} />
          <Line x1="4" y1="17" x2="20" y2="17" stroke={stroke} strokeWidth={2} />
          <Circle cx="9" cy="7" r="2" fill={color} />
          <Circle cx="15" cy="12" r="2" fill={color} />
          <Circle cx="11" cy="17" r="2" fill={color} />
        </>
      );
      break;
    case 'close':
    case 'x':
      content = <><Line x1="6" y1="6" x2="18" y2="18" stroke={stroke} strokeWidth={2} /><Line x1="18" y1="6" x2="6" y2="18" stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'chevron':
      content = <Path d={name.includes('up') ? 'm6 14 6-6 6 6' : name.includes('down') ? 'm6 10 6 6 6-6' : 'm9 5 7 7-7 7'} {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'location':
    case 'navigate':
      content = <><Path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" {...strokeProps} stroke={stroke} strokeWidth={2} /><Circle cx="12" cy="9" r="2.2" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'time':
      content = <><Circle cx="12" cy="12" r="8.5" {...strokeProps} stroke={stroke} strokeWidth={2} /><Path d="M12 7v5l3 2" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'people':
      content = <><Circle cx="9" cy="8" r="3" {...strokeProps} stroke={stroke} strokeWidth={2} /><Circle cx="17" cy="9" r="2.5" {...strokeProps} stroke={stroke} strokeWidth={2} /><Path d="M3.5 20a5.5 5.5 0 0 1 11 0M15 14a4.5 4.5 0 0 1 5.5 4" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'person':
      content = <><Circle cx="12" cy="8" r="3" {...strokeProps} stroke={stroke} strokeWidth={2} /><Path d="M5 21a7 7 0 0 1 14 0" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'heart':
      content = <Path d="M20 8.5c0 5-8 10-8 10s-8-5-8-10A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8 2.5Z" {...strokeProps} fill={fill} stroke={stroke} strokeWidth={2} />;
      break;
    case 'checkmark':
      content = <Path d="m5 12 4 4L19 6" {...strokeProps} stroke={stroke} strokeWidth={2.3} />;
      break;
    case 'call':
    case 'phone':
      content = <Path d="M6 4 9 3l2 5-2 1a13 13 0 0 0 6 6l1-2 5 2-1 3c-1 2-4 2-7 0-4-2-7-5-9-9-2-3-2-5 2-5Z" {...strokeProps} fill={fill} stroke={stroke} strokeWidth={1.8} />;
      break;
    case 'mail':
      content = <><Rect x="3" y="5" width="18" height="14" rx="2" {...strokeProps} stroke={stroke} strokeWidth={2} /><Path d="m4 7 8 6 8-6" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'card':
      content = <><Rect x="3" y="5" width="18" height="14" rx="2" {...strokeProps} stroke={stroke} strokeWidth={2} /><Line x1="3" y1="10" x2="21" y2="10" stroke={stroke} strokeWidth={2} /><Line x1="7" y1="15" x2="12" y2="15" stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'alert':
    case 'warning':
      content = <><Circle cx="12" cy="12" r="9" {...strokeProps} stroke={stroke} strokeWidth={2} /><Line x1="12" y1="7" x2="12" y2="13" stroke={stroke} strokeWidth={2} /><Circle cx="12" cy="17" r="1" fill={stroke} /></>;
      break;
    case 'refresh':
      content = <Path d="M20 11a8 8 0 0 0-14-4L4 9M4 5v4h4M4 13a8 8 0 0 0 14 4l2-2M20 19v-4h-4" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'remove':
      content = <Line x1="6" y1="12" x2="18" y2="12" stroke={stroke} strokeWidth={2} />;
      break;
    case 'add':
      content = <><Line x1="12" y1="5" x2="12" y2="19" stroke={stroke} strokeWidth={2} /><Line x1="5" y1="12" x2="19" y2="12" stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'cash':
      content = <><Rect x="3" y="6" width="18" height="12" rx="2" {...strokeProps} stroke={stroke} strokeWidth={2} /><Circle cx="12" cy="12" r="2.5" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'chatbubble':
      content = <Path d="M5 18 3 21l5-2h7a6 6 0 0 0 0-12H9a6 6 0 0 0-4 11Z" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'play-circle':
      content = <><Circle cx="12" cy="12" r="9" {...strokeProps} stroke={stroke} strokeWidth={2} /><Path d="m10 8 6 4-6 4V8Z" {...strokeProps} fill={fill} stroke={stroke} strokeWidth={1.5} /></>;
      break;
    case 'image':
    case 'images':
      content = <><Rect x="3" y="5" width="18" height="14" rx="2" {...strokeProps} stroke={stroke} strokeWidth={2} /><Circle cx="8" cy="10" r="1.5" fill={color} /><Path d="m4 17 5-5 3 3 2-2 6 5" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'map':
      content = <Path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'calculator':
      content = <><Rect x="5" y="3" width="14" height="18" rx="2" {...strokeProps} stroke={stroke} strokeWidth={2} /><Rect x="8" y="6" width="8" height="3" {...strokeProps} stroke={stroke} strokeWidth={1.5} /><Circle cx="9" cy="13" r="1" fill={color} /><Circle cx="15" cy="13" r="1" fill={color} /><Circle cx="9" cy="17" r="1" fill={color} /><Circle cx="15" cy="17" r="1" fill={color} /></>;
      break;
    case 'megaphone':
      content = <><Path d="M4 11v2l12 5V6L4 11Z" {...strokeProps} stroke={stroke} strokeWidth={2} /><Path d="M16 9h3a2 2 0 0 1 0 4h-3M6 15l1 5h3l-1-4" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'mic':
      content = <><Rect x="8" y="3" width="8" height="12" rx="4" {...strokeProps} stroke={stroke} strokeWidth={2} /><Path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'storefront':
      content = <><Path d="M4 10v10h16V10M3 10l2-6h14l2 6M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 20v-6h6v6" {...strokeProps} stroke={stroke} strokeWidth={1.8} /></>;
      break;
    case 'branch':
      content = <><Circle cx="6" cy="6" r="2" {...strokeProps} stroke={stroke} strokeWidth={2} /><Circle cx="18" cy="6" r="2" {...strokeProps} stroke={stroke} strokeWidth={2} /><Circle cx="12" cy="18" r="2" {...strokeProps} stroke={stroke} strokeWidth={2} /><Path d="M6 8v3c0 2 2 3 6 3h6M12 14v2" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'whatsapp':
      content = <><Circle cx="12" cy="12" r="8" {...strokeProps} stroke={stroke} strokeWidth={2} /><Path d="M8.5 8.5c.5 4 3 6.5 7 7l1.5-1.5-2-1.2-.9 1a5.5 5.5 0 0 1-3.4-3.4l1-.9-1.2-2-2 1Z" {...strokeProps} stroke={stroke} strokeWidth={1.5} /></>;
      break;
    case 'flash':
      content = <Path d="m13 2-8 12h6l-1 8 8-12h-6l1-8Z" {...strokeProps} fill={fill} stroke={stroke} strokeWidth={2} />;
      break;
    case 'download':
      content = <><Path d="M12 3v12M7 11l5 5 5-5M4 20h16" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'share':
      content = <><Circle cx="18" cy="5" r="2.5" {...strokeProps} stroke={stroke} strokeWidth={2} /><Circle cx="6" cy="12" r="2.5" {...strokeProps} stroke={stroke} strokeWidth={2} /><Circle cx="18" cy="19" r="2.5" {...strokeProps} stroke={stroke} strokeWidth={2} /><Path d="m8.2 10.8 7.5-4.4M8.2 13.2l7.5 4.4" {...strokeProps} stroke={stroke} strokeWidth={2} /></>;
      break;
    case 'document':
      content = <Path d="M6 3h8l4 4v14H6zM14 3v5h4M9 13h6M9 17h6" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    case 'bookmark':
      content = <Path d="M6 4h12v17l-6-4-6 4V4Z" {...strokeProps} fill={fill} stroke={stroke} strokeWidth={2} />;
      break;
    case 'hand':
      content = <Path d="M8 12V6a1.5 1.5 0 0 1 3 0v5V4a1.5 1.5 0 0 1 3 0v7V5.5a1.5 1.5 0 0 1 3 0V12l1-1a1.5 1.5 0 0 1 2 2l-3 5a5 5 0 0 1-4 2H9a5 5 0 0 1-5-5v-2a1.5 1.5 0 0 1 3 0v1" {...strokeProps} stroke={stroke} strokeWidth={1.7} />;
      break;
    case 'send':
      content = <Path d="m3 4 18 8-18 8 3-8-3-8Zm3 8h15" {...strokeProps} stroke={stroke} strokeWidth={2} />;
      break;
    default:
      content = <Circle cx="12" cy="12" r="7" {...strokeProps} stroke={stroke} strokeWidth={2} />;
  }

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" style={style}>
      {content}
    </Svg>
  );
}
