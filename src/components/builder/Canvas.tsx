import React from 'react';
import { useBuilder } from './BuilderContext';
import { RenderElement } from './RenderElement';

export const Canvas: React.FC = () => {
  const { elements, setSelectedId } = useBuilder();

  return (
    <main 
      className="flex-1 overflow-y-auto bg-slate-200 p-8"
      onClick={() => setSelectedId(null)}
    >
      <div className="mx-auto max-w-5xl bg-white min-h-[800px] shadow-xl rounded-xl ring-1 ring-slate-300 overflow-hidden" onClick={e => e.stopPropagation()}>
        {elements.map(el => (
          <RenderElement key={el.id} element={el} isRoot={true} />
        ))}
      </div>
    </main>
  );
};
