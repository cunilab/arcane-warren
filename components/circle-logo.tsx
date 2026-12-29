import { getArt } from '@/lib/warren';

export function CircleLogo({ id, size = 20, alt = '' }: { id: string; size?: number; alt?: string }) {
  const art = getArt(`circles/logos/${id}`);
  return (
    <img
      className="warren-circle-logo"
      src={art.src}
      alt={alt}
      width={size}
      height={size}
      style={{ width: size, height: size }}
    />
  );
}
