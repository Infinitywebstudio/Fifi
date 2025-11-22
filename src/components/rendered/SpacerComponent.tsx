import React from 'react';
import { ComponentProps } from '@types/index';

interface SpacerProps extends ComponentProps {
  height: string;
}

export const SpacerComponent: React.FC<SpacerProps> = ({ height }) => {
  return <div style={{ height }} />;
};
