import {useState} from 'react';
import {BeeMark} from './BrandMarks';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  showGoldWash?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  showGoldWash = true,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`img-frame relative overflow-hidden bg-[#141414] ${className}`}>
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#141414] p-6 text-center">
          <BeeMark className="mb-3 w-12 text-[#FFC400]/70" />
          <span className="font-mono text-xs text-neutral-400">{alt || 'ClickBee Media'}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
      {showGoldWash && !failed && <span aria-hidden="true" className="gold-wash" />}
    </div>
  );
}
