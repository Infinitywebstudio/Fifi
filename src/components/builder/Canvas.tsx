import React from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { useBuilderStore } from '@store/builderStore';
import { ComponentItem } from './ComponentItem';

export const Canvas: React.FC = () => {
  const { components, moveComponent, selectComponent } = useBuilderStore();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    moveComponent(active.id as string, over.id as string, 'after');
  };

  const handleCanvasClick = () => {
    selectComponent(null);
  };

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: '20px',
        overflow: 'auto',
        minHeight: '100vh'
      }}
      onClick={handleCanvasClick}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          backgroundColor: '#fff',
          minHeight: '600px',
          padding: '20px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}
      >
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={components.map((c) => c.id)} strategy={verticalListSortingStrategy}>
            {components.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '60px 20px',
                  color: '#999'
                }}
              >
                Glissez et déposez des composants ici pour commencer à construire votre page
              </div>
            ) : (
              components.map((component) => (
                <ComponentItem key={component.id} component={component} />
              ))
            )}
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
};
