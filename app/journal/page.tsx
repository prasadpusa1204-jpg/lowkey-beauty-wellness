
import { Suspense } from 'react';
import { JournalPage } from '../../src/views/JournalPage';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading journal...</div>}>
      <JournalPage />
    </Suspense>
  );
}
