import { ReadingPage } from '@/reading';
import type { AppDeps } from './dependencies';

export function App({ deps }: { deps: AppDeps }) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">{__APP_NAME__}</h1>
      <ReadingPage deps={deps.reading} />
    </main>
  );
}
