import React from 'react';
import { useBuilderStore } from '@store/builderStore';
import { Component } from '@types/index';

export const PropertiesPanel: React.FC = () => {
  const { components, selectedComponentId, updateComponent } = useBuilderStore();

  const findComponentById = (comps: Component[], id: string): Component | null => {
    for (const comp of comps) {
      if (comp.id === id) return comp;
      if (comp.children) {
        const found = findComponentById(comp.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  if (!selectedComponentId) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
        Sélectionnez un composant pour modifier ses propriétés
      </div>
    );
  }

  const selectedComponent = findComponentById(components, selectedComponentId);

  if (!selectedComponent) {
    return <div>Composant non trouvé</div>;
  }

  const handlePropChange = (key: string, value: any) => {
    updateComponent(selectedComponentId, {
      props: {
        ...selectedComponent.props,
        [key]: value
      }
    });
  };

  const renderInput = (key: string, value: any) => {
    const inputStyle: React.CSSProperties = {
      width: '100%',
      padding: '8px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '14px'
    };

    if (typeof value === 'number') {
      return (
        <input
          type="number"
          value={value}
          onChange={(e) => handlePropChange(key, parseInt(e.target.value) || 0)}
          style={inputStyle}
        />
      );
    }

    if (typeof value === 'boolean') {
      return (
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => handlePropChange(key, e.target.checked)}
          style={{ width: 'auto' }}
        />
      );
    }

    if (key.toLowerCase().includes('color')) {
      return (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            type="color"
            value={value}
            onChange={(e) => handlePropChange(key, e.target.value)}
            style={{ width: '50px', height: '36px', border: 'none' }}
          />
          <input
            type="text"
            value={value}
            onChange={(e) => handlePropChange(key, e.target.value)}
            style={{ ...inputStyle, flex: 1 }}
          />
        </div>
      );
    }

    if (key === 'content' || value.length > 50) {
      return (
        <textarea
          value={value}
          onChange={(e) => handlePropChange(key, e.target.value)}
          rows={4}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
      );
    }

    return (
      <input
        type="text"
        value={value}
        onChange={(e) => handlePropChange(key, e.target.value)}
        style={inputStyle}
      />
    );
  };

  return (
    <div>
      <h3 style={{ marginBottom: '16px', fontSize: '16px' }}>
        {selectedComponent.type.charAt(0).toUpperCase() + selectedComponent.type.slice(1)}
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {Object.entries(selectedComponent.props).map(([key, value]) => (
          <div key={key}>
            <label
              style={{
                display: 'block',
                marginBottom: '4px',
                fontSize: '12px',
                fontWeight: 'bold',
                color: '#666',
                textTransform: 'capitalize'
              }}
            >
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </label>
            {renderInput(key, value)}
          </div>
        ))}
      </div>
    </div>
  );
};
