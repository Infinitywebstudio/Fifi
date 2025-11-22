import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Component } from '@types/index';
import { ComponentRenderer } from '../rendered/ComponentRenderer';
import { useBuilderStore } from '@store/builderStore';

interface ComponentItemProps {
  component: Component;
}

export const ComponentItem: React.FC<ComponentItemProps> = ({ component }) => {
  const { selectedComponentId, selectComponent, deleteComponent } = useBuilderStore();
  const isSelected = selectedComponentId === component.id;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: component.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    position: 'relative',
    outline: isSelected ? '2px solid #007cba' : '1px dashed transparent',
    cursor: 'pointer',
    marginBottom: '8px'
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectComponent(component.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteComponent(component.id);
  };

  return (
    <div ref={setNodeRef} style={style} onClick={handleClick}>
      {isSelected && (
        <div
          style={{
            position: 'absolute',
            top: '0',
            right: '0',
            zIndex: 10,
            background: '#007cba',
            color: '#fff',
            padding: '4px 8px',
            fontSize: '12px',
            display: 'flex',
            gap: '8px'
          }}
        >
          <span {...attributes} {...listeners} style={{ cursor: 'move' }}>
            ⋮⋮
          </span>
          <button
            onClick={handleDelete}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              padding: '0'
            }}
          >
            🗑️
          </button>
        </div>
      )}
      <ComponentRenderer component={component} />
    </div>
  );
};
