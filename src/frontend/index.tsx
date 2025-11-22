import React from 'react';
import { createRoot } from 'react-dom/client';
import { ComponentRenderer } from '../components/rendered/ComponentRenderer';
import { Component } from '@types/index';
import '../styles/frontend.css';

const initFrontend = () => {
  const containers = document.querySelectorAll('.fifi-page-content');

  containers.forEach((container) => {
    const contentData = container.getAttribute('data-fifi-content');

    if (!contentData) return;

    try {
      const pageContent = JSON.parse(contentData);
      const root = createRoot(container);

      root.render(
        <div>
          {pageContent.components.map((component: Component) => (
            <ComponentRenderer key={component.id} component={component} />
          ))}
        </div>
      );
    } catch (error) {
      console.error('Erreur lors du rendu Fifi:', error);
    }
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFrontend);
} else {
  initFrontend();
}
