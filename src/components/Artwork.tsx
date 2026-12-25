import React from 'react';

/** A gold seal with two ribbons */
export const CertificateSealSvg: React.FC = () => (
  <svg viewBox="0 0 80 96" width="66" height="79" aria-hidden="true" className="certificate-seal">
    <path d="M26 58 17 94l12-7 8 9 6-32zM54 58l9 36-12-7-8 9-6-32z" fill="#b3202c" />
    <path d="M26 58 17 94l12-7 3-26zM54 58l9 36-12-7-3-26z" fill="#8c1822" />
    <circle cx="40" cy="38" r="35" fill="#d99b1d" />
    <circle cx="40" cy="38" r="31" fill="#f0b63a" />
    <circle cx="40" cy="38" r="25" fill="none" stroke="#8a5f0c" strokeWidth="1.5" strokeDasharray="3 3" />
    <path d="m40 20 5.3 11.3 12.3 1.5-9.1 8.5 2.4 12.2L40 47.4l-10.9 6.1 2.4-12.2-9.1-8.5 12.3-1.5z" fill="#8a5f0c" />
  </svg>
);
