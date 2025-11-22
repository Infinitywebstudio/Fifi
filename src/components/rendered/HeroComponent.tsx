import React from 'react';
import { ComponentProps } from '@types/index';

interface HeroProps extends ComponentProps {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonUrl: string;
  backgroundImage: string;
  backgroundColor: string;
  height: string;
  textAlign: string;
}

export const HeroComponent: React.FC<HeroProps> = (props) => {
  const {
    title,
    subtitle,
    buttonText,
    buttonUrl,
    backgroundImage,
    backgroundColor,
    height,
    textAlign
  } = props;

  const style: React.CSSProperties = {
    height,
    backgroundColor,
    backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: textAlign === 'center' ? 'center' : textAlign === 'right' ? 'flex-end' : 'flex-start',
    padding: '60px 20px',
    textAlign: textAlign as any
  };

  return (
    <div style={style}>
      <h1 style={{ fontSize: '48px', marginBottom: '16px', color: '#fff' }}>{title}</h1>
      <p style={{ fontSize: '20px', marginBottom: '24px', color: '#fff' }}>{subtitle}</p>
      {buttonText && (
        <a
          href={buttonUrl}
          style={{
            display: 'inline-block',
            padding: '12px 32px',
            backgroundColor: '#007cba',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            fontWeight: 'bold'
          }}
        >
          {buttonText}
        </a>
      )}
    </div>
  );
};
