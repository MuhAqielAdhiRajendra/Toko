import React, { useRef, useEffect } from 'react';
import { useBuilder } from './BuilderContext';

export const ResizableWrapper: React.FC<{ id: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ id, children, style }) => {
  const { selectedId, updateElement } = useBuilder();
  const isSelected = selectedId === id;
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Ref to hold the starting dimensions for resize
  const resizeState = useRef<{ startX: number; startY: number; startW: number; startH: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    resizeState.current = {
      startX: e.clientX,
      startY: e.clientY,
      startW: rect.width,
      startH: rect.height,
    };
    
    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);
  };

  const handlePointerMove = (e: PointerEvent) => {
    if (!resizeState.current) return;
    const { startX, startY, startW, startH } = resizeState.current;
    
    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;
    
    // Calculate new dimensions
    const newWidth = Math.max(50, startW + deltaX);
    const newHeight = Math.max(20, startH + deltaY);
    
    // Apply visually immediately for smoothness
    if (containerRef.current) {
      containerRef.current.style.width = `${newWidth}px`;
      containerRef.current.style.height = `${newHeight}px`;
    }
  };

  const handlePointerUp = (e: PointerEvent) => {
    if (!resizeState.current || !containerRef.current) return;
    
    // Commit to state
    updateElement(id, { 
      style: { 
        width: containerRef.current.style.width, 
        height: containerRef.current.style.height 
      } 
    });

    resizeState.current = null;
    document.removeEventListener('pointermove', handlePointerMove);
    document.removeEventListener('pointerup', handlePointerUp);
  };

  return (
    <div 
      ref={containerRef}
      style={{ position: 'relative', ...style }}
    >
      {children}
      
      {isSelected && (
        <div 
          onPointerDown={handlePointerDown}
          style={{
            position: 'absolute',
            bottom: '-5px',
            right: '-5px',
            width: '12px',
            height: '12px',
            backgroundColor: '#3b82f6',
            border: '2px solid white',
            cursor: 'nwse-resize',
            zIndex: 100,
            borderRadius: '50%',
            boxShadow: '0 0 4px rgba(0,0,0,0.3)'
          }}
        />
      )}
    </div>
  );
};
