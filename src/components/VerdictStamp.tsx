import React from 'react';
import type { VerdictChoice } from '../engine/types';

/** Each verdict has a shape of its own, with a fine line inside a thick one. None of them looks more right. */
const FRAMES: Record<VerdictChoice, [outer: string, inner: string]> = {
  approve: ['M4 70a146 65 0 1 0 292 0a146 65 0 1 0-292 0z', 'M13 70a137 56.5 0 1 0 274 0a137 56.5 0 1 0-274 0z'],
  approve_with_conditions: [
    'M20 4H280A16 16 0 0 0 296 20V120A16 16 0 0 0 280 136H20A16 16 0 0 0 4 120V20A16 16 0 0 0 20 4Z',
    'M25 13H275A21 21 0 0 0 287 25V115A21 21 0 0 0 275 127H25A21 21 0 0 0 13 115V25A21 21 0 0 0 25 13Z',
  ],
  reject: ['M44 4H256L296 40V100L256 136H44L4 100V40Z', 'M47.5 13H252.5L287 44V96L252.5 127H47.5L13 96V44Z'],
};

const Line: React.FC<{ y: number; size: number; small?: boolean; children: string }> = ({ y, size, small, children }) => (
  <text className={small ? 'verdict-ink__small' : undefined} x="150" y={y} fontSize={size} textAnchor="middle">
    {children}
  </text>
);

/** The verdict in ink. On the filed folder it also has room for whom the advice is about. */
export const VerdictStamp: React.FC<{ verdict: VerdictChoice; supplier?: string }> = ({ verdict, supplier }) => {
  const [outer, inner] = FRAMES[verdict];
  const hasConditions = verdict === 'approve_with_conditions';
  // The oval is narrow at the foot, and some suppliers have long names.
  const room = verdict === 'approve' ? 180 : 230;
  return (
    <svg className="verdict-ink" viewBox="0 0 300 140" aria-hidden="true">
      <path d={outer} strokeWidth="5" />
      <path d={inner} strokeWidth="1.6" />
      {supplier && <Line small y={hasConditions ? 34 : 41} size={11}>PAPERMINT ADVISES</Line>}
      {hasConditions ? (
        <>
          <Line y={supplier ? 68 : 66} size={supplier ? 39 : 44}>APPROVE</Line>
          <Line y={supplier ? 92 : 100} size={supplier ? 20 : 25}>WITH CONDITIONS</Line>
        </>
      ) : (
        <Line y={85} size={supplier ? 44 : 50}>{verdict.toUpperCase()}</Line>
      )}
      {supplier && (
        <Line small y={hasConditions ? 114 : 107} size={Math.min(11, room / (supplier.length * 0.85))}>
          {supplier.toUpperCase()}
        </Line>
      )}
    </svg>
  );
};
