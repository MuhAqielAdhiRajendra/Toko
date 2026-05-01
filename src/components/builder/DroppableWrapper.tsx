import React from 'react';
import { useDroppable } from '@dnd-kit/core';

export const DroppableWrapper: React.FC<{ id: string; children: React.ReactNode; isRoot?: boolean }> = ({ id, children, isRoot }) => {
  const { isOver, setNodeRef } = useDroppable({
    id,
    data: {
      isContainer: true
    }
  });

  const style: React.CSSProperties = {
    minHeight: isRoot ? '100vh' : '50px',
    border: isOver ? '2px dashed #3b82f6' : (isRoot ? 'none' : '1px dashed transparent'),
    backgroundColor: isOver ? 'rgba(59, 130, 246, 0.05)' : 'transparent',
    transition: 'all 0.2s ease',
    padding: '10px'
  };

  return (
    <div ref={setNodeRef} style={style} className={`droppable-container ${isRoot ? 'root-canvas' : ''}`}>
      {children}
    </div>
  );
};
