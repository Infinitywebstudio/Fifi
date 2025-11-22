import { ComponentDefinition } from '@types/index';

export const componentDefinitions: ComponentDefinition[] = [
  {
    type: 'container',
    label: 'Container',
    icon: '📦',
    category: 'layout',
    defaultProps: {
      backgroundColor: '#ffffff',
      padding: '20px',
      maxWidth: '1200px',
      margin: '0 auto'
    }
  },
  {
    type: 'columns',
    label: 'Columns',
    icon: '📊',
    category: 'layout',
    defaultProps: {
      columns: 2,
      gap: '20px'
    }
  },
  {
    type: 'hero',
    label: 'Hero Section',
    icon: '🎯',
    category: 'layout',
    defaultProps: {
      title: 'Your Headline Here',
      subtitle: 'Your subtitle here',
      buttonText: 'Call to Action',
      buttonUrl: '#',
      backgroundImage: '',
      backgroundColor: '#f5f5f5',
      height: '500px',
      textAlign: 'center'
    }
  },
  {
    type: 'heading',
    label: 'Heading',
    icon: 'H',
    category: 'content',
    defaultProps: {
      text: 'Heading Text',
      level: 2,
      color: '#000000',
      fontSize: '32px',
      textAlign: 'left'
    }
  },
  {
    type: 'text',
    label: 'Text',
    icon: '📝',
    category: 'content',
    defaultProps: {
      content: 'Your text here...',
      fontSize: '16px',
      color: '#333333',
      lineHeight: '1.6'
    }
  },
  {
    type: 'button',
    label: 'Button',
    icon: '🔘',
    category: 'interactive',
    defaultProps: {
      text: 'Click Me',
      url: '#',
      backgroundColor: '#007cba',
      textColor: '#ffffff',
      padding: '12px 24px',
      borderRadius: '4px',
      fontSize: '16px'
    }
  },
  {
    type: 'image',
    label: 'Image',
    icon: '🖼️',
    category: 'media',
    defaultProps: {
      src: 'https://via.placeholder.com/800x400',
      alt: 'Image',
      width: '100%',
      height: 'auto',
      objectFit: 'cover'
    }
  },
  {
    type: 'spacer',
    label: 'Spacer',
    icon: '↕️',
    category: 'layout',
    defaultProps: {
      height: '50px'
    }
  },
  {
    type: 'divider',
    label: 'Divider',
    icon: '➖',
    category: 'layout',
    defaultProps: {
      color: '#e0e0e0',
      thickness: '1px',
      style: 'solid'
    }
  }
];

export const getComponentDefinition = (type: string): ComponentDefinition | undefined => {
  return componentDefinitions.find((def) => def.type === type);
};

export const generateUniqueId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
