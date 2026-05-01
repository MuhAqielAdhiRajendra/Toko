import React from 'react';
import { useDraggable } from '@dnd-kit/core';

export const DraggableWrapper: React.FC<{ id: string; type: string; children: React.ReactNode }> = ({ id, type, children }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    data: {
      type,
      isNew: false
    }
  });

  const style: React.CSSProperties = {
    opacity: isDragging ? 0.5 : 1,
    cursor: 'grab',
    position: 'relative'
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {children}
    </div>
  );
};
