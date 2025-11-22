import React, { useState } from 'react';
import { componentDefinitions, generateUniqueId } from '@utils/componentDefinitions';
import { useBuilderStore } from '@store/builderStore';
import { PropertiesPanel } from './PropertiesPanel';

export const Sidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'components' | 'properties'>('components');
  const { addComponent, selectedComponentId } = useBuilderStore();

  const handleAddComponent = (type: string) => {
    const definition = componentDefinitions.find((def) => def.type === type);
    if (!definition) return;

    const newComponent = {
      id: generateUniqueId(),
      type: definition.type,
      props: { ...definition.defaultProps }
    };

    addComponent(newComponent);
  };

  const groupedComponents = componentDefinitions.reduce((acc, def) => {
    if (!acc[def.category]) {
      acc[def.category] = [];
    }
    acc[def.category].push(def);
    return acc;
  }, {} as Record<string, typeof componentDefinitions>);

  return (
    <div
      style={{
        width: '300px',
        backgroundColor: '#fff',
        borderLeft: '1px solid #ddd',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh'
      }}
    >
      <div style={{ display: 'flex', borderBottom: '1px solid #ddd' }}>
        <button
          onClick={() => setActiveTab('components')}
          style={{
            flex: 1,
            padding: '12px',
            background: activeTab === 'components' ? '#007cba' : '#f5f5f5',
            color: activeTab === 'components' ? '#fff' : '#000',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Composants
        </button>
        <button
          onClick={() => setActiveTab('properties')}
          style={{
            flex: 1,
            padding: '12px',
            background: activeTab === 'properties' ? '#007cba' : '#f5f5f5',
            color: activeTab === 'properties' ? '#fff' : '#000',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Propriétés
        </button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '16px' }}>
        {activeTab === 'components' ? (
          <>
            {Object.entries(groupedComponents).map(([category, components]) => (
              <div key={category} style={{ marginBottom: '24px' }}>
                <h3
                  style={{
                    fontSize: '14px',
                    textTransform: 'uppercase',
                    color: '#666',
                    marginBottom: '12px'
                  }}
                >
                  {category}
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {components.map((def) => (
                    <button
                      key={def.type}
                      onClick={() => handleAddComponent(def.type)}
                      style={{
                        padding: '12px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        background: '#fff',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '12px',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#007cba';
                        e.currentTarget.style.backgroundColor = '#f0f8ff';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#ddd';
                        e.currentTarget.style.backgroundColor = '#fff';
                      }}
                    >
                      <span style={{ fontSize: '24px' }}>{def.icon}</span>
                      <span>{def.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </>
        ) : (
          <PropertiesPanel />
        )}
      </div>
    </div>
  );
};
