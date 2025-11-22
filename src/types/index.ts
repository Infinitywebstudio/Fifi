export interface ComponentProps {
  [key: string]: any;
}

export interface Component {
  id: string;
  type: string;
  props: ComponentProps;
  children?: Component[];
}

export interface PageContent {
  components: Component[];
}

export interface Template {
  id: string;
  name: string;
  content: PageContent;
}

export interface BuilderState {
  components: Component[];
  selectedComponent: string | null;
  isDragging: boolean;
  history: PageContent[];
  historyIndex: number;
}

export type ComponentType =
  | 'hero'
  | 'text'
  | 'image'
  | 'button'
  | 'container'
  | 'columns'
  | 'heading'
  | 'spacer'
  | 'divider';

export interface ComponentDefinition {
  type: ComponentType;
  label: string;
  icon: string;
  defaultProps: ComponentProps;
  category: 'layout' | 'content' | 'media' | 'interactive';
}

declare global {
  interface Window {
    fifiBuilder: {
      postId: number;
      apiUrl: string;
      nonce: string;
      adminUrl: string;
    };
  }
}
