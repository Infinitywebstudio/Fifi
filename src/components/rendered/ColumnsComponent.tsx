import React from 'react';
import { ComponentProps, Component } from '@types/index';
import { ComponentRenderer } from './ComponentRenderer';

interface ColumnsProps extends ComponentProps {
  columns: number;
  gap: string;
  children?: Component[];
}

export const ColumnsComponent: React.FC<ColumnsProps> = ({ columns, gap, children }) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap
      }}
    >
      {children?.map((child) => (
        <div key={child.id}>
          <ComponentRenderer component={child} />
        </div>
      ))}
    </div>
  );
};
