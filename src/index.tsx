import React from 'react';
import { createRoot } from 'react-dom/client';
import { Builder } from './components/builder/Builder';
import './styles/index.css';

const initBuilder = () => {
  const editorContainer = document.getElementById('fifi-page-builder-root');

  if (!editorContainer) {
    console.error('Fifi Builder: Container not found');
    return;
  }

  const root = createRoot(editorContainer);
  root.render(<Builder />);
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBuilder);
} else {
  initBuilder();
}
