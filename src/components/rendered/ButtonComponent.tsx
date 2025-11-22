import React from 'react';
import { ComponentProps } from '@types/index';

interface ButtonProps extends ComponentProps {
  text: string;
  url: string;
  backgroundColor: string;
  textColor: string;
  padding: string;
  borderRadius: string;
  fontSize: string;
}

export const ButtonComponent: React.FC<ButtonProps> = ({
  text,
  url,
  backgroundColor,
  textColor,
  padding,
  borderRadius,
  fontSize
}) => {
  return (
    <a
      href={url}
      style={{
        display: 'inline-block',
        backgroundColor,
        color: textColor,
        padding,
        borderRadius,
        fontSize,
        textDecoration: 'none',
        fontWeight: 'bold',
        cursor: 'pointer',
        border: 'none',
        margin: '10px 0'
      }}
    >
      {text}
    </a>
  );
};
