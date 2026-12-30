import React, { useId } from 'react';

/** The office stamp: a turned handle, a brass collar, and rubber that was violet before anybody can remember. */
export const RubberStamp: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
  const id = `stamp${useId().replace(/\W/g, '')}`;
  return (
    <svg viewBox="0 0 120 141" aria-hidden="true" {...props}>
      <linearGradient id={`${id}wood`}>
        <stop offset="0" stopColor="#3a2013" />
        <stop offset=".3" stopColor="#b0764a" />
        <stop offset=".48" stopColor="#85502c" />
        <stop offset="1" stopColor="#2b170d" />
      </linearGradient>
      <linearGradient id={`${id}brass`}>
        <stop offset="0" stopColor="#7d5a22" />
        <stop offset=".32" stopColor="#fbefcc" />
        <stop offset=".6" stopColor="#c39c56" />
        <stop offset="1" stopColor="#6b4a18" />
      </linearGradient>
      <path
        fill={`url(#${id}wood)`}
        d="M60 3C76 3 86 14 86 27C86 41 74 47 71 58C69 66 71 74 75 80H45C49 74 51 66 49 58C46 47 34 41 34 27C34 14 44 3 60 3ZM20 87H100Q109 88 110 97V123H10V97Q11 88 20 87Z"
      />
      <path
        d="M36 21Q60 30 84 21M35 28Q60 37 85 28M12 101Q50 97 108 102M11 111Q60 106 109 112"
        fill="none"
        stroke="#2b170d"
        strokeOpacity=".5"
        strokeWidth="1.2"
      />
      <path d="M42 80q0-2 2-2h32q2 0 2 2v7H42z" fill={`url(#${id}brass)`} />
      <path d="M40 97h40v17H40z" fill="#efe6cd" />
      <text x="60" y="109.5" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="700" fontSize="10" fill="#1b2040">
        P.M.
      </text>
      <path d="M8 123h104v6H8z" fill="#141a3c" />
      <path d="M6 129h108v8H6z" fill="#4a38b8" />
    </svg>
  );
};
