import { ImageResponse } from 'next/og';
import { ogImage } from '../lib/ogImage';

export const alt = 'Natesh L — freelance React developer for hire';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(ogImage(), size);
}
