import React from 'react';
import { ComponentProps } from '@types/index';

interface ImageProps extends ComponentProps {
  src: string;
  alt: string;
  width: string;
  height: string;
  objectFit: string;
}

export const ImageComponent: React.FC<ImageProps> = ({ src, alt, width, height, objectFit }) => {
  return (
    <img
      src={src}
      alt={alt}
      style={{
        width,
        height,
        objectFit: objectFit as any,
        display: 'block'
      }}
    />
  );
};
