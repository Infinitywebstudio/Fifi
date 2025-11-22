import React from 'react';
import { ComponentProps, Component } from '@types/index';
import { ComponentRenderer } from './ComponentRenderer';

interface ContainerProps extends ComponentProps {
  backgroundColor: string;
  padding: string;
  maxWidth: string;
  margin: string;
  children?: Component[];
}

export const ContainerComponent: React.FC<ContainerProps> = ({
  backgroundColor,
  padding,
  maxWidth,
  margin,
  children
}) => {
  return (
    <div
      style={{
        backgroundColor,
        padding,
        maxWidth,
        margin
      }}
    >
      {children?.map((child) => (
        <ComponentRenderer key={child.id} component={child} />
      ))}
    </div>
  );
};
