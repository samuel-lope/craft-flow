import React from 'react';
import { RenderableShape } from '../types';

interface CanvasAreaProps {
  shapes: RenderableShape[];
}

const CanvasArea: React.FC<CanvasAreaProps> = ({ shapes }) => {
  return (
    <div className="w-full h-full bg-[#111] relative overflow-hidden bg-[radial-gradient(#222_1px,transparent_1px)] [background-size:20px_20px]">
      <svg className="w-full h-full pointer-events-none">
        {shapes.map((shape) => {
          if (shape.type === 'circle') {
            return (
              <circle
                key={shape.id}
                cx={shape.x}
                cy={shape.y}
                r={shape.width ? shape.width / 2 : 50}
                fill={shape.fill}
                stroke={shape.stroke}
                strokeWidth={shape.strokeWidth}
              />
            );
          } else if (shape.type === 'rectangle') {
            return (
              <rect
                key={shape.id}
                x={shape.x - (shape.width || 100) / 2}
                y={shape.y - (shape.height || 100) / 2}
                width={shape.width || 100}
                height={shape.height || 100}
                fill={shape.fill}
                stroke={shape.stroke}
                strokeWidth={shape.strokeWidth}
                transform={`rotate(${shape.rotation || 0}, ${shape.x}, ${shape.y})`}
              />
            );
          } else if (shape.type === 'triangle') {
            // Equilateral triangle calc
            const size = shape.width || 100;
            const h = size * (Math.sqrt(3) / 2);
            // Points relative to center
            const p1 = `0,-${h * 2 / 3}`;
            const p2 = `-${size / 2},${h / 3}`;
            const p3 = `${size / 2},${h / 3}`;
            
            return (
              <g key={shape.id} transform={`translate(${shape.x}, ${shape.y}) rotate(${shape.rotation || 0})`}>
                <polygon
                  points={`${p1} ${p2} ${p3}`}
                  fill={shape.fill}
                  stroke={shape.stroke}
                  strokeWidth={shape.strokeWidth}
                />
              </g>
            );
          }
          return null;
        })}
      </svg>
      
      {/* Legend / Overlay */}
      <div className="absolute top-4 left-4 text-gray-500 pointer-events-none">
        <h1 className="text-2xl font-bold text-gray-200">Canvas Preview</h1>
        <p className="text-xs">Visualizing parametric data flow</p>
      </div>
    </div>
  );
};

export default CanvasArea;