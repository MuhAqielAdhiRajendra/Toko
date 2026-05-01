import React from 'react';
import type { AppElement } from './types';
import { useBuilder } from './BuilderContext';
import { DraggableWrapper } from './DraggableWrapper';
import { DroppableWrapper } from './DroppableWrapper';
import { ResizableWrapper } from './ResizableWrapper';

export const RenderElement: React.FC<{ element: AppElement; isRoot?: boolean }> = ({ element, isRoot }) => {
  const { selectedId, setSelectedId } = useBuilder();
  const isSelected = selectedId === element.id;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedId(element.id);
  };

  const baseStyle: React.CSSProperties = {
    ...element.style,
    outline: isSelected ? '2px solid #3b82f6' : 'none',
    outlineOffset: '-2px',
    transition: 'outline 0.2s',
  };

  const renderContent = () => {
    switch (element.type) {
      case 'Row':
      case 'Column':
      case 'div':
      case 'span':
        const Tag = (element.type === 'span' ? 'span' : 'div') as keyof JSX.IntrinsicElements;
        const Container = (
          <Tag style={baseStyle} onClick={handleClick}>
            {element.children?.map(child => (
              <RenderElement key={child.id} element={child} />
            ))}
            {(!element.children || element.children.length === 0) && (
              <div style={{ padding: '10px', color: '#999', fontSize: '12px' }}>Drag items here</div>
            )}
          </Tag>
        );

        // Make it droppable if it's a container
        if (element.type === 'Row' || element.type === 'Column' || element.type === 'div') {
          return <DroppableWrapper id={element.id} isRoot={isRoot}>{Container}</DroppableWrapper>;
        }
        return Container;

      case 'Text':
      case 'heading':
      case 'paragraph':
        const TextTag = (element.type === 'heading' ? 'h2' : 'p') as keyof JSX.IntrinsicElements;
        return <TextTag style={baseStyle} onClick={handleClick}>{element.props.content || 'Text Block'}</TextTag>;

      case 'Button':
      case 'button':
        return <button style={baseStyle} onClick={handleClick}>{element.props.content || 'Button'}</button>;

      case 'Image':
      case 'image':
        return (
          <ResizableWrapper id={element.id} style={{ display: 'inline-block' }}>
            <img 
              style={{ ...baseStyle, width: '100%', height: '100%', display: 'block' }} 
              src={element.props.src || 'https://via.placeholder.com/150'} 
              alt="img"
              onClick={handleClick}
            />
          </ResizableWrapper>
        );

      default:
        return <div style={baseStyle} onClick={handleClick}>Unknown: {element.type}</div>;
    }
  };

  // Root shouldn't be draggable
  if (isRoot) return renderContent();

  return (
    <DraggableWrapper id={element.id} type={element.type}>
      {renderContent()}
    </DraggableWrapper>
  );
};
