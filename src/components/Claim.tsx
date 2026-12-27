import React from 'react';
import { FoilStrip } from './Hologram';

/** What the supplier told us. It is printed like money, until somebody proves that it is false. */
export const Claim: React.FC<{ isVoid?: boolean; children: React.ReactNode }> = ({
  isVoid = false,
  children,
}) => (
  <span className={isVoid ? 'claim claim--void' : 'claim'}>
    <FoilStrip isVoid={isVoid} />
    <span className="claim__text">
      {isVoid && <span className="visually-hidden">Void: </span>}
      {isVoid ? <span className="claim__struck">{children}</span> : children}
    </span>
  </span>
);
