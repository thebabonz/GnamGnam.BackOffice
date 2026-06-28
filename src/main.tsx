import { Suspense } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';


const root = createRoot(document.getElementById('root')!);

root.render(
    <Suspense>
      <App />
    </Suspense>
);

// Redecalare forwardRef
declare module 'react' {
  function forwardRef<T, P = {}>(
    render: (props: P, ref: React.Ref<T>) => React.ReactNode | null,
  ): (props: P & React.RefAttributes<T>) => React.ReactNode | null;
}
