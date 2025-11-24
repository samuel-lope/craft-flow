import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { NodeData } from '../types';

// --- SLIDER NODE ---
export const SliderNode = memo(({ data, id }: { data: NodeData, id: string }) => {
  return (
    <div className="bg-gray-800 border-2 border-gray-600 rounded-md p-3 min-w-[160px] shadow-lg">
      <div className="text-xs font-bold text-gray-300 mb-2 uppercase tracking-wider">{data.label}</div>
      <input
        type="range"
        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        min={data.min as number || 0}
        max={data.max as number || 800}
        value={data.value}
        onChange={(evt) => data.onChange && data.onChange(Number(evt.target.value))}
      />
      <div className="flex justify-between mt-1">
        <span className="text-xs text-blue-400 font-mono">{data.value}</span>
      </div>
      <Handle type="source" position={Position.Right} className="!bg-blue-500 !w-3 !h-3" />
    </div>
  );
});

// --- COLOR NODE ---
export const ColorNode = memo(({ data }: { data: NodeData }) => {
  return (
    <div className="bg-gray-800 border-2 border-gray-600 rounded-md p-3 min-w-[140px] shadow-lg">
      <div className="text-xs font-bold text-gray-300 mb-2 uppercase tracking-wider">{data.label}</div>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={data.value}
          onChange={(evt) => data.onChange && data.onChange(evt.target.value)}
          className="w-8 h-8 rounded border-none cursor-pointer bg-transparent"
        />
        <span className="text-xs text-gray-400 font-mono">{data.value}</span>
      </div>
      <Handle type="source" position={Position.Right} className="!bg-purple-500 !w-3 !h-3" />
    </div>
  );
});

// --- SHAPE NODES (Circle, Rect, Triangle) ---
// These nodes have inputs on the Left and pass their existence to the "Engine" via the graph structure.
// They don't output a "value" to another node in this MVP, they represent the sink/terminator.

const InputRow = ({ label, id }: { label: string, id: string }) => (
  <div className="relative flex items-center justify-between py-1">
    <Handle type="target" position={Position.Left} id={id} className="!bg-green-500 !w-2 !h-2 !left-[-8px]" />
    <span className="text-xs text-gray-400 ml-2">{label}</span>
  </div>
);

export const ShapeNodeCircle = memo(({ data }: { data: NodeData }) => {
  return (
    <div className="bg-gray-900 border-2 border-green-600 rounded-md p-2 min-w-[120px] shadow-xl">
       <div className="text-xs font-bold text-green-400 mb-2 border-b border-gray-700 pb-1 text-center">CIRCLE</div>
       <InputRow label="Position X" id="x" />
       <InputRow label="Position Y" id="y" />
       <InputRow label="Radius" id="radius" />
       <InputRow label="Fill Color" id="fill" />
       <InputRow label="Stroke Color" id="stroke" />
    </div>
  );
});

export const ShapeNodeRect = memo(({ data }: { data: NodeData }) => {
  return (
    <div className="bg-gray-900 border-2 border-green-600 rounded-md p-2 min-w-[120px] shadow-xl">
       <div className="text-xs font-bold text-green-400 mb-2 border-b border-gray-700 pb-1 text-center">RECTANGLE</div>
       <InputRow label="Position X" id="x" />
       <InputRow label="Position Y" id="y" />
       <InputRow label="Width" id="width" />
       <InputRow label="Height" id="height" />
       <InputRow label="Fill Color" id="fill" />
       <InputRow label="Stroke Color" id="stroke" />
       <InputRow label="Rotation" id="rotation" />
    </div>
  );
});

export const ShapeNodeTriangle = memo(({ data }: { data: NodeData }) => {
  return (
    <div className="bg-gray-900 border-2 border-green-600 rounded-md p-2 min-w-[120px] shadow-xl">
       <div className="text-xs font-bold text-green-400 mb-2 border-b border-gray-700 pb-1 text-center">TRIANGLE</div>
       <InputRow label="Position X" id="x" />
       <InputRow label="Position Y" id="y" />
       <InputRow label="Size" id="size" />
       <InputRow label="Fill Color" id="fill" />
       <InputRow label="Stroke Color" id="stroke" />
       <InputRow label="Rotation" id="rotation" />
    </div>
  );
});