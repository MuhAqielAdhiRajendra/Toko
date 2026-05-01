import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { useBuilder } from './BuilderContext';
import type { ElementType } from './types';

const ToolboxItem: React.FC<{ type: ElementType; label: string }> = ({ type, label }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `toolbox-${type}`,
    data: {
      type,
      isNew: true
    }
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`p-3 bg-white border border-slate-200 rounded-lg shadow-sm text-sm font-semibold text-slate-700 cursor-grab hover:border-indigo-400 transition-colors ${isDragging ? 'opacity-50' : ''}`}
    >
      {label}
    </div>
  );
};

export const Sidebar: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { selectedId, elements, updateElement, removeElement } = useBuilder();

  const findElement = (els: any[], id: string): any => {
    for (const el of els) {
      if (el.id === id) return el;
      if (el.children) {
        const found = findElement(el.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  const selectedElement = selectedId ? findElement(elements, selectedId) : null;

  return (
    <aside className="w-80 bg-slate-50 border-r border-slate-200 flex flex-col h-screen shadow-2xl z-50">
      <div className="p-4 border-b border-slate-200 bg-white flex justify-between items-center">
        <h2 className="font-black text-slate-800">Builder Tools</h2>
        <button onClick={onClose} className="text-xs bg-slate-900 text-white px-3 py-1.5 rounded font-bold">Keluar</button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {!selectedElement ? (
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase mb-3">Layout</h3>
              <div className="grid grid-cols-2 gap-2">
                <ToolboxItem type="Row" label="Row (Flex)" />
                <ToolboxItem type="Column" label="Column" />
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase mb-3">Basic Elements</h3>
              <div className="grid grid-cols-2 gap-2">
                <ToolboxItem type="Text" label="Text Block" />
                <ToolboxItem type="Image" label="Image" />
                <ToolboxItem type="Button" label="Button" />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-indigo-600">Editing: {selectedElement.type}</h3>
              {selectedElement.id !== 'root' && (
                <button onClick={() => removeElement(selectedElement.id)} className="text-xs text-red-500 hover:text-red-700 font-bold">Delete</button>
              )}
            </div>

            {(selectedElement.type === 'Text' || selectedElement.type === 'Button') && (
              <div>
                <label className="block text-xs font-semibold mb-1">Content</label>
                <input 
                  type="text" 
                  value={selectedElement.props.content || ''} 
                  onChange={(e) => updateElement(selectedElement.id, { props: { ...selectedElement.props, content: e.target.value } })}
                  className="w-full border border-slate-300 rounded p-2 text-sm"
                />
              </div>
            )}

            {selectedElement.type === 'Image' && (
              <div>
                <label className="block text-xs font-semibold mb-1">Image URL</label>
                <input 
                  type="text" 
                  value={selectedElement.props.src || ''} 
                  onChange={(e) => updateElement(selectedElement.id, { props: { ...selectedElement.props, src: e.target.value } })}
                  className="w-full border border-slate-300 rounded p-2 text-sm"
                />
              </div>
            )}

            {/* Layout styles for Rows/Columns */}
            {(selectedElement.type === 'Row' || selectedElement.type === 'Column' || selectedElement.type === 'root') && (
              <>
                <div>
                  <label className="block text-xs font-semibold mb-1">Flex Direction</label>
                  <select 
                    value={selectedElement.style?.flexDirection || 'row'}
                    onChange={(e) => updateElement(selectedElement.id, { style: { flexDirection: e.target.value } })}
                    className="w-full border border-slate-300 rounded p-2 text-sm"
                  >
                    <option value="row">Row</option>
                    <option value="column">Column</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Gap</label>
                  <input 
                    type="text" 
                    value={selectedElement.style?.gap || ''} 
                    onChange={(e) => updateElement(selectedElement.id, { style: { gap: e.target.value } })}
                    className="w-full border border-slate-300 rounded p-2 text-sm"
                    placeholder="10px"
                  />
                </div>
              </>
            )}

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold mb-1">Width</label>
                <input 
                  type="text" 
                  value={selectedElement.style?.width || ''} 
                  onChange={(e) => updateElement(selectedElement.id, { style: { width: e.target.value } })}
                  className="w-full border border-slate-300 rounded p-2 text-sm"
                  placeholder="auto"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Height</label>
                <input 
                  type="text" 
                  value={selectedElement.style?.height || ''} 
                  onChange={(e) => updateElement(selectedElement.id, { style: { height: e.target.value } })}
                  className="w-full border border-slate-300 rounded p-2 text-sm"
                  placeholder="auto"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Background Color</label>
              <input 
                type="color" 
                value={selectedElement.style?.backgroundColor || '#ffffff'} 
                onChange={(e) => updateElement(selectedElement.id, { style: { backgroundColor: e.target.value } })}
                className="w-full h-10 border border-slate-300 rounded p-1 cursor-pointer"
              />
            </div>

            <button onClick={() => updateElement(selectedId, {})} className="w-full bg-slate-200 text-slate-700 py-2 rounded text-sm font-bold mt-4">Back to Tools</button>
          </div>
        )}
      </div>
    </aside>
  );
};
