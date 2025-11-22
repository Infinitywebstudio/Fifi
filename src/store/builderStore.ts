import { create } from 'zustand';
import { Component, PageContent } from '@types/index';

interface BuilderStore {
  components: Component[];
  selectedComponentId: string | null;
  isDragging: boolean;
  history: PageContent[];
  historyIndex: number;
  isSaving: boolean;

  // Actions
  setComponents: (components: Component[]) => void;
  addComponent: (component: Component, parentId?: string) => void;
  updateComponent: (id: string, props: Partial<Component>) => void;
  deleteComponent: (id: string) => void;
  selectComponent: (id: string | null) => void;
  moveComponent: (draggedId: string, targetId: string, position: 'before' | 'after' | 'inside') => void;
  setIsDragging: (isDragging: boolean) => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  saveToHistory: () => void;
  setSaving: (isSaving: boolean) => void;
}

export const useBuilderStore = create<BuilderStore>((set, get) => ({
  components: [],
  selectedComponentId: null,
  isDragging: false,
  history: [],
  historyIndex: -1,
  isSaving: false,

  setComponents: (components) => {
    set({ components });
    get().saveToHistory();
  },

  addComponent: (component, parentId) => {
    set((state) => {
      let newComponents = [...state.components];

      if (parentId) {
        const addToParent = (components: Component[]): Component[] => {
          return components.map((c) => {
            if (c.id === parentId) {
              return {
                ...c,
                children: [...(c.children || []), component]
              };
            }
            if (c.children) {
              return {
                ...c,
                children: addToParent(c.children)
              };
            }
            return c;
          });
        };
        newComponents = addToParent(newComponents);
      } else {
        newComponents.push(component);
      }

      return { components: newComponents };
    });
    get().saveToHistory();
  },

  updateComponent: (id, props) => {
    set((state) => {
      const updateInTree = (components: Component[]): Component[] => {
        return components.map((c) => {
          if (c.id === id) {
            return { ...c, ...props };
          }
          if (c.children) {
            return {
              ...c,
              children: updateInTree(c.children)
            };
          }
          return c;
        });
      };

      return { components: updateInTree(state.components) };
    });
    get().saveToHistory();
  },

  deleteComponent: (id) => {
    set((state) => {
      const deleteFromTree = (components: Component[]): Component[] => {
        return components
          .filter((c) => c.id !== id)
          .map((c) => {
            if (c.children) {
              return {
                ...c,
                children: deleteFromTree(c.children)
              };
            }
            return c;
          });
      };

      return {
        components: deleteFromTree(state.components),
        selectedComponentId: state.selectedComponentId === id ? null : state.selectedComponentId
      };
    });
    get().saveToHistory();
  },

  selectComponent: (id) => {
    set({ selectedComponentId: id });
  },

  moveComponent: (draggedId, targetId, position) => {
    set((state) => {
      let draggedComponent: Component | null = null;

      const findAndRemove = (components: Component[]): Component[] => {
        return components.filter((c) => {
          if (c.id === draggedId) {
            draggedComponent = c;
            return false;
          }
          if (c.children) {
            c.children = findAndRemove(c.children);
          }
          return true;
        });
      };

      let newComponents = findAndRemove([...state.components]);

      if (!draggedComponent) return state;

      const insertComponent = (components: Component[]): Component[] => {
        const result: Component[] = [];

        for (const c of components) {
          if (c.id === targetId) {
            if (position === 'before') {
              result.push(draggedComponent);
              result.push(c);
            } else if (position === 'after') {
              result.push(c);
              result.push(draggedComponent);
            } else if (position === 'inside') {
              result.push({
                ...c,
                children: [...(c.children || []), draggedComponent]
              });
            }
          } else {
            if (c.children) {
              result.push({
                ...c,
                children: insertComponent(c.children)
              });
            } else {
              result.push(c);
            }
          }
        }

        return result;
      };

      newComponents = insertComponent(newComponents);

      return { components: newComponents };
    });
    get().saveToHistory();
  },

  setIsDragging: (isDragging) => {
    set({ isDragging });
  },

  saveToHistory: () => {
    set((state) => {
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push({ components: state.components });

      return {
        history: newHistory.slice(-50), // Keep last 50 states
        historyIndex: Math.min(newHistory.length - 1, 49)
      };
    });
  },

  undo: () => {
    const state = get();
    if (state.historyIndex > 0) {
      const newIndex = state.historyIndex - 1;
      set({
        components: state.history[newIndex].components,
        historyIndex: newIndex
      });
    }
  },

  redo: () => {
    const state = get();
    if (state.historyIndex < state.history.length - 1) {
      const newIndex = state.historyIndex + 1;
      set({
        components: state.history[newIndex].components,
        historyIndex: newIndex
      });
    }
  },

  canUndo: () => {
    const state = get();
    return state.historyIndex > 0;
  },

  canRedo: () => {
    const state = get();
    return state.historyIndex < state.history.length - 1;
  },

  setSaving: (isSaving) => {
    set({ isSaving });
  }
}));
