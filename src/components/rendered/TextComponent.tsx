import React from 'react';
import { ComponentProps } from '@types/index';

interface TextProps extends ComponentProps {
  content: string;
  fontSize: string;
  color: string;
  lineHeight: string;
}

export const TextComponent: React.FC<TextProps> = ({ content, fontSize, color, lineHeight }) => {
  return (
    <p
      style={{
        fontSize,
        color,
        lineHeight,
        margin: '16px 0'
      }}
    >
      {content}
    </p>
  );
};
