import React from 'react';
import { ComponentProps } from '@types/index';

interface HeadingProps extends ComponentProps {
  text: string;
  level: number;
  color: string;
  fontSize: string;
  textAlign: string;
}

export const HeadingComponent: React.FC<HeadingProps> = ({ text, level, color, fontSize, textAlign }) => {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;

  return (
    <Tag
      style={{
        color,
        fontSize,
        textAlign: textAlign as any,
        margin: '20px 0'
      }}
    >
      {text}
    </Tag>
  );
};
