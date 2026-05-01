import React, { createContext, useContext, useState } from 'react';
import type { AppElement, ElementType } from './types';

interface BuilderContextType {
  elements: AppElement[];
  setElements: React.Dispatch<React.SetStateAction<AppElement[]>>;
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  updateElement: (id: string, updates: Partial<AppElement>) => void;
  removeElement: (id: string) => void;
}

const BuilderContext = createContext<BuilderContextType | undefined>(undefined);

export const BuilderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [elements, setElements] = useState<AppElement[]>([
    {
      id: 'root',
      type: 'Column',
      props: {},
      style: { 
        minHeight: '100%', 
        padding: '20px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '10px' 
      },
      children: []
    }
  ]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const updateElementRecursive = (els: AppElement[], id: string, updates: Partial<AppElement>): AppElement[] => {
    return els.map(el => {
      if (el.id === id) {
        return { ...el, ...updates, style: { ...el.style, ...updates.style }, props: { ...el.props, ...updates.props } };
      }
      if (el.children) {
        return { ...el, children: updateElementRecursive(el.children, id, updates) };
      }
      return el;
    });
  };

  const removeElementRecursive = (els: AppElement[], id: string): AppElement[] => {
    return els.filter(el => {
      if (el.id === id) return false;
      if (el.children) {
        el.children = removeElementRecursive(el.children, id);
      }
      return true;
    });
  };

  const updateElement = (id: string, updates: Partial<AppElement>) => {
    setElements(prev => updateElementRecursive(prev, id, updates));
  };

  const removeElement = (id: string) => {
    setElements(prev => removeElementRecursive(prev, id));
    if (selectedId === id) setSelectedId(null);
  };

  return (
    <BuilderContext.Provider value={{ elements, setElements, selectedId, setSelectedId, updateElement, removeElement }}>
      {children}
    </BuilderContext.Provider>
  );
};

export const useBuilder = () => {
  const context = useContext(BuilderContext);
  if (!context) throw new Error('useBuilder must be used within a BuilderProvider');
  return context;
};
