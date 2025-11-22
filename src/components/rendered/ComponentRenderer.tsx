import React from 'react';
import { Component } from '@types/index';
import { HeroComponent } from './HeroComponent';
import { TextComponent } from './TextComponent';
import { HeadingComponent } from './HeadingComponent';
import { ButtonComponent } from './ButtonComponent';
import { ImageComponent } from './ImageComponent';
import { ContainerComponent } from './ContainerComponent';
import { ColumnsComponent } from './ColumnsComponent';
import { SpacerComponent } from './SpacerComponent';
import { DividerComponent } from './DividerComponent';

interface ComponentRendererProps {
  component: Component;
}

export const ComponentRenderer: React.FC<ComponentRendererProps> = ({ component }) => {
  const { type, props, children } = component;

  const componentProps = { ...props, children };

  switch (type) {
    case 'hero':
      return <HeroComponent {...componentProps} />;
    case 'text':
      return <TextComponent {...componentProps} />;
    case 'heading':
      return <HeadingComponent {...componentProps} />;
    case 'button':
      return <ButtonComponent {...componentProps} />;
    case 'image':
      return <ImageComponent {...componentProps} />;
    case 'container':
      return <ContainerComponent {...componentProps} />;
    case 'columns':
      return <ColumnsComponent {...componentProps} />;
    case 'spacer':
      return <SpacerComponent {...componentProps} />;
    case 'divider':
      return <DividerComponent {...componentProps} />;
    default:
      return <div>Unknown component type: {type}</div>;
  }
};
