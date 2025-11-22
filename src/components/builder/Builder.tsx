import React, { useEffect } from 'react';
import { Header } from './Header';
import { Canvas } from './Canvas';
import { Sidebar } from './Sidebar';
import { useBuilderStore } from '@store/builderStore';
import { api } from '@utils/api';

export const Builder: React.FC = () => {
  const { setComponents } = useBuilderStore();

  useEffect(() => {
    const loadPageContent = async () => {
      try {
        const content = await api.getPageContent(window.fifiBuilder.postId);
        setComponents(content.components || []);
      } catch (error) {
        console.error('Erreur lors du chargement de la page:', error);
      }
    };

    loadPageContent();
  }, [setComponents]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const { undo, redo, canUndo, canRedo } = useBuilderStore.getState();

      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        if (canUndo()) {
          undo();
        }
      }

      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        if (canRedo()) {
          redo();
        }
      }

      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        const saveButton = document.querySelector('[title="💾 Sauvegarder"]') as HTMLButtonElement;
        if (saveButton) {
          saveButton.click();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Canvas />
        <Sidebar />
      </div>
    </div>
  );
};
