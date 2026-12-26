import type {ReactNode} from 'react';

import NeuralBackground from '@site/src/components/NeuralBackground';

/**
 * Wraps the whole site. It stays mounted while navigating, so the animated background
 * does not restart on every page.
 */
export default function Root({children}: {children: ReactNode}): ReactNode {
  return (
    <>
      <NeuralBackground />
      {children}
    </>
  );
}
