import { getArt } from '@/lib/warren';

export function LucernaLogo({ size = 20, alt = '' }: { size?: number; alt?: string }) {
  const art = getArt('brand/lucerna');
  return (
    <img
      className="warren-lucerna-logo"
      src={art.src}
      alt={alt}
      width={size}
      height={size}
      style={{ width: size, height: size }}
    />
  );
}
