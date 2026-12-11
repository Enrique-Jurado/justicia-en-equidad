import React from 'react';

interface GovCoLogoProps {
  className?: string;
  height?: number;
}

export const GovCoLogo: React.FC<GovCoLogoProps> = ({ className = '', height = 22 }) => {
  const heightClass =
    height === 30
      ? 'h-[30px]'
      : height === 28
      ? 'h-7'
      : height === 24
      ? 'h-6'
      : 'h-[22px]';

  return (
    <a
      href="https://www.gov.co/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center focus:outline-hidden focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-[#004899] rounded-xs"
      aria-label="Abrir el portal GOV.CO en una nueva pestaña"
    >
      <img
        src="images/branding/logo-govco-header.png"
        alt="GOV.CO"
        className={`inline-block object-contain select-none shrink-0 w-auto ${heightClass} ${className}`}
      />
    </a>
  );
};

export { GovCoFooterLogo } from './GovCoFooterLogo';
