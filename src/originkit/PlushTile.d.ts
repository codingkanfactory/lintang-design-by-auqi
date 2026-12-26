import type { ComponentType } from 'react';

/* Deklarasi luar untuk komponen Originkit Plush Tile yang dipasang verbatim.
   File PlushTile.tsx tidak diubah; deklarasi ini hanya memberi tipe props
   untuk pemakaian di dashboard (kode tempelannya punya properti preset
   dragRotate yang tidak ada di tipe Response bawaannya). */
export interface PlushTileUsageProps {
  image?: string | { src?: string; srcSet?: string; alt?: string } | null;
  artwork?: { fit?: 'contain' | 'cover'; size?: number; offsetY?: number };
  background?: string;
  furColor?: string;
  fur?: { density?: number; length?: number; lift?: number; frizz?: number; flow?: 'art' | 'radial' | 'down' };
  scale?: number;
  radius?: number;
  puff?: number;
  placement?: { x?: number; y?: number; angle?: number; tilt?: number };
  entrance?: { animate?: boolean; delay?: number; duration?: number };
  response?: { reach?: number; strength?: number; parallax?: number };
  breeze?: number;
  advanced?: Record<string, number | string>;
  style?: React.CSSProperties;
}

declare const PlushTile: ComponentType<PlushTileUsageProps>;
export default PlushTile;
