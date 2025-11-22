import React from 'react';
import { useBuilderStore } from '@store/builderStore';
import { api } from '@utils/api';

export const Header: React.FC = () => {
  const { components, canUndo, canRedo, undo, redo, isSaving, setSaving } = useBuilderStore();

  const handleSave = async () => {
    try {
      setSaving(true);
      await api.savePageContent(window.fifiBuilder.postId, { components });
      alert('Page sauvegardée avec succès!');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      alert('Erreur lors de la sauvegarde de la page');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      style={{
        height: '60px',
        backgroundColor: '#23282d',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        borderBottom: '1px solid #000'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '20px' }}>Fifi Page Builder</h1>
      </div>

      <div style={{ display: 'flex', gap: '12px' }}>
        <button
          onClick={undo}
          disabled={!canUndo()}
          style={{
            padding: '8px 16px',
            backgroundColor: canUndo() ? '#0073aa' : '#555',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: canUndo() ? 'pointer' : 'not-allowed',
            fontSize: '14px'
          }}
          title="Annuler (Ctrl+Z)"
        >
          ↶ Annuler
        </button>

        <button
          onClick={redo}
          disabled={!canRedo()}
          style={{
            padding: '8px 16px',
            backgroundColor: canRedo() ? '#0073aa' : '#555',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: canRedo() ? 'pointer' : 'not-allowed',
            fontSize: '14px'
          }}
          title="Refaire (Ctrl+Y)"
        >
          ↷ Refaire
        </button>

        <button
          onClick={handleSave}
          disabled={isSaving}
          style={{
            padding: '8px 24px',
            backgroundColor: '#00a32a',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: isSaving ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: 'bold'
          }}
        >
          {isSaving ? 'Sauvegarde...' : '💾 Sauvegarder'}
        </button>
      </div>
    </div>
  );
};
