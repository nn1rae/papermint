import React, { lazy, Suspense } from 'react';

type Props = { caseId: string } | { caseIds: readonly string[] };

// Neither the shelf nor its engravings are needed before the first report.
// A missing chunk must leave the report and the case drawer usable.
const Display = lazy(async () => {
  try {
    const { NewSouvenir, Souvenirs } = await import('./Souvenirs');
    return {
      default: (props: Props) => 'caseId' in props
        ? <NewSouvenir caseId={props.caseId} />
        : <Souvenirs caseIds={props.caseIds} />,
    };
  } catch {
    return { default: () => <p role="status">The souvenirs did not arrive. Reload to try again.</p> };
  }
});

export const SouvenirDisplay: React.FC<Props> = (props) => (
  <Suspense fallback={<p role="status">Unpacking the souvenirs…</p>}>
    <Display {...props} />
  </Suspense>
);
