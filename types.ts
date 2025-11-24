// Shape Types
export type ShapeType = 'circle' | 'rectangle' | 'triangle';

export interface RenderableShape {
  id: string;
  type: ShapeType;
  x: number;
  y: number;
  width?: number; // Used for rect width or circle radius (width/2)
  height?: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
  rotation: number;
}

// Node Data Types used in React Flow
export interface NodeData extends Record<string, unknown> {
  label: string;
  value?: any;
  onChange?: (val: any) => void;
  // Specific properties for shape nodes to hold default values if not connected
  defaults?: {
    x?: number;
    y?: number;
    w?: number;
    h?: number;
    fill?: string;
    stroke?: string;
    strokeWidth?: number;
    rotation?: number;
  };
}

export enum NodeType {
  SLIDER = 'sliderNode',
  COLOR = 'colorNode',
  SHAPE_CIRCLE = 'shapeCircle',
  SHAPE_RECT = 'shapeRect',
  SHAPE_TRIANGLE = 'shapeTriangle',
}

// Gemini Types
export interface GeneratedGraph {
  nodes: {
    id: string;
    type: string;
    position: { x: number; y: number };
    data: any;
  }[];
  edges: {
    id: string;
    source: string;
    target: string;
    sourceHandle?: string;
    targetHandle?: string;
  }[];
}