import { useState } from 'react';
import { Compass } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/asylTourConfig';

interface BrandLogoProps {
  sizeClass?: string;
  roundedClass?: string;
  alt?: string;
}

export function BrandLogo({
  sizeClass = 'w-9 h-9',
  roundedClass = 'rounded-full',
  alt = COMPANY_CONFIG.brandFullRu,
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={`inline-flex items-center justify-center bg-white border border-slate-200 overflow-hidden shrink-0 p-0.5 ${sizeClass} ${roundedClass}`}
    >
      {!failed && COMPANY_CONFIG.logoUrl ? (
        <img
          src={COMPANY_CONFIG.logoUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain rounded-full"
        />
      ) : (
        <Compass className="w-5 h-5 text-cyan-800" aria-hidden="true" />
      )}
    </span>
  );
}
