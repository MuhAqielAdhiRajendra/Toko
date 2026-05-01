import React from 'react';
import { DndContext, type DragEndEvent, DragOverlay, useSensor, useSensors, PointerSensor, closestCorners } from '@dnd-kit/core';
import { Sidebar } from './Sidebar';
import { Canvas } from './Canvas';
import { BuilderProvider, useBuilder } from './BuilderContext';
import type { AppElement, ElementType } from './types';

const generateId = () => Math.random().toString(36).substr(2, 9);

const BuilderContent: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { elements, setElements } = useBuilder();
  const [activeDrag, setActiveDrag] = React.useState<{ type: string; id: string } | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragStart = (event: any) => {
    setActiveDrag({
      type: event.active.data.current?.type,
      id: event.active.id
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDrag(null);
    const { active, over } = event;

    if (!over) return; // Dropped outside

    const isNew = active.data.current?.isNew;
    const elementType = active.data.current?.type as ElementType;
    const targetContainerId = over.id as string;

    if (isNew && elementType) {
      // Create new element
      const newElement: AppElement = {
        id: generateId(),
        type: elementType,
        props: {},
        style: {},
        children: []
      };

      // Set defaults
      if (elementType === 'Row') {
        newElement.style = { display: 'flex', flexDirection: 'row', gap: '10px', padding: '10px', minHeight: '50px', border: '1px dashed #ccc' };
      } else if (elementType === 'Column') {
        newElement.style = { display: 'flex', flexDirection: 'column', gap: '10px', padding: '10px', minHeight: '50px', border: '1px dashed #ccc' };
      } else if (elementType === 'Text') {
        newElement.props.content = 'New Text Block';
      } else if (elementType === 'Button') {
        newElement.props.content = 'Click Me';
        newElement.style = { padding: '10px 20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '5px' };
      } else if (elementType === 'Image') {
        newElement.props.src = 'https://via.placeholder.com/300x200?text=Image';
        newElement.style = { width: '300px', height: '200px' };
      }

      // Add to tree
      const addRecursive = (nodes: AppElement[]): AppElement[] => {
        return nodes.map(node => {
          if (node.id === targetContainerId) {
            return { ...node, children: [...(node.children || []), newElement] };
          }
          if (node.children) {
            return { ...node, children: addRecursive(node.children) };
          }
          return node;
        });
      };

      setElements(prev => addRecursive(prev));
    }
    // Note: Reordering logic for existing canvas items requires complex sortable context setup.
    // For this prototype, we support adding from toolbox perfectly to any nested container.
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex h-screen overflow-hidden font-sans bg-slate-200">
        <Sidebar onClose={onClose} />
        <Canvas />
      </div>

      <DragOverlay>
        {activeDrag ? (
          <div className="p-3 bg-indigo-600 text-white rounded shadow-2xl opacity-80 text-sm font-bold">
            Dragging: {activeDrag.type}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export const Builder: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <BuilderProvider>
    <BuilderContent onClose={onClose} />
  </BuilderProvider>
);
