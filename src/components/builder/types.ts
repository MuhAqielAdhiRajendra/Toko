export type ElementType = 'Row' | 'Column' | 'Text' | 'Image' | 'Button';

export interface AppElement {
  id: string;
  type: ElementType;
  props: Record<string, any>; // e.g., content, src, href
  style: React.CSSProperties; // custom styles including width/height
  children: AppElement[];
}

// Drag & Drop specific types
export const ItemTypes = {
  TOOLBOX_ITEM: 'TOOLBOX_ITEM',
  CANVAS_ITEM: 'CANVAS_ITEM'
};

export interface ActiveDragData {
  type: ElementType;
  isNew: boolean;
  id?: string;
}
