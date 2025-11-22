import React from 'react';
import { ComponentProps } from '@types/index';

interface DividerProps extends ComponentProps {
  color: string;
  thickness: string;
  style: string;
}

export const DividerComponent: React.FC<DividerProps> = ({ color, thickness, style }) => {
  return (
    <hr
      style={{
        border: 'none',
        borderTop: `${thickness} ${style} ${color}`,
        margin: '20px 0'
      }}
    />
  );
};
