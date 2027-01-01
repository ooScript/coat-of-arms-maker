// Mount the standalone editor with an optional repository link and optional starter.
// The demo uses browser storage only. See README.md for setup and exports.
import { createRoot } from 'react-dom/client';
import CoatOfArmsEditor from './src/Editor';
const query = new URLSearchParams(window.location.search);
createRoot(document.getElementById('root')!).render(
  <CoatOfArmsEditor
    initialPreset={query.get('preset') || undefined}
    sourceUrl={import.meta.env?.VITE_EDITOR_REPOSITORY_URL || undefined}
  />,
);
