import React, { useCallback, useMemo } from 'react';
import { 
  ReactFlow, 
  Controls, 
  Background, 
  addEdge, 
  Connection, 
  Edge, 
  Node, 
  useNodesState, 
  useEdgesState,
  BackgroundVariant,
  ReactFlowProvider
} from '@xyflow/react';
import { 
  SliderNode, 
  ColorNode, 
  ShapeNodeCircle, 
  ShapeNodeRect, 
  ShapeNodeTriangle 
} from './components/CustomNodes';
import CanvasArea from './components/CanvasArea';
import { NodeType, RenderableShape } from './types';

const nodeTypes = {
  [NodeType.SLIDER]: SliderNode,
  [NodeType.COLOR]: ColorNode,
  [NodeType.SHAPE_CIRCLE]: ShapeNodeCircle,
  [NodeType.SHAPE_RECT]: ShapeNodeRect,
  [NodeType.SHAPE_TRIANGLE]: ShapeNodeTriangle,
};

const initialNodes: Node[] = [
  { 
    id: 'slider-x', 
    type: NodeType.SLIDER, 
    position: { x: 50, y: 50 }, 
    data: { label: 'X Position', value: 400, min: 0, max: 1000 } 
  },
  { 
    id: 'slider-y', 
    type: NodeType.SLIDER, 
    position: { x: 50, y: 180 }, 
    data: { label: 'Y Position', value: 300, min: 0, max: 800 } 
  },
  { 
    id: 'slider-size', 
    type: NodeType.SLIDER, 
    position: { x: 50, y: 310 }, 
    data: { label: 'Size', value: 150, min: 10, max: 400 } 
  },
  { 
    id: 'color-fill', 
    type: NodeType.COLOR, 
    position: { x: 250, y: 50 }, 
    data: { label: 'Fill Color', value: '#3b82f6' } 
  },
  { 
    id: 'shape-1', 
    type: NodeType.SHAPE_CIRCLE, 
    position: { x: 500, y: 100 }, 
    data: { label: 'Main Circle' } 
  },
];

const initialEdges: Edge[] = [
  { id: 'e1', source: 'slider-x', target: 'shape-1', targetHandle: 'x' },
  { id: 'e2', source: 'slider-y', target: 'shape-1', targetHandle: 'y' },
  { id: 'e3', source: 'slider-size', target: 'shape-1', targetHandle: 'radius' },
  { id: 'e4', source: 'color-fill', target: 'shape-1', targetHandle: 'fill' },
];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // --- Graph Processing Engine ---
  // Calculates the shape properties based on node connections
  const computedShapes = useMemo(() => {
    const shapes: RenderableShape[] = [];

    // Filter out only shape nodes
    const shapeNodes = nodes.filter(n => 
      [NodeType.SHAPE_CIRCLE, NodeType.SHAPE_RECT, NodeType.SHAPE_TRIANGLE].includes(n.type as NodeType)
    );

    shapeNodes.forEach(shapeNode => {
      // Default values
      const props: any = {
        x: 400,
        y: 300,
        width: 100, // doubles as size or radius*2
        height: 100,
        fill: '#ffffff',
        stroke: '#ffffff',
        strokeWidth: 2,
        rotation: 0,
      };

      // Find connections to this node
      const connections = edges.filter(e => e.target === shapeNode.id);

      connections.forEach(conn => {
        const sourceNode = nodes.find(n => n.id === conn.source);
        if (sourceNode && conn.targetHandle) {
          const val = sourceNode.data.value;
          
          switch (conn.targetHandle) {
            case 'x': props.x = Number(val); break;
            case 'y': props.y = Number(val); break;
            case 'radius': props.width = Number(val) * 2; break; // Radius to diameter
            case 'width': props.width = Number(val); break;
            case 'size': props.width = Number(val); break;
            case 'height': props.height = Number(val); break;
            case 'fill': props.fill = String(val); break;
            case 'stroke': props.stroke = String(val); break;
            case 'rotation': props.rotation = Number(val); break;
          }
        }
      });

      shapes.push({
        id: shapeNode.id,
        type: shapeNode.type === NodeType.SHAPE_CIRCLE ? 'circle' : 
              shapeNode.type === NodeType.SHAPE_RECT ? 'rectangle' : 'triangle',
        ...props
      });
    });

    return shapes;
  }, [nodes, edges]);

  // --- Handlers ---

  const onConnect = useCallback((params: Connection) => {
    setEdges((eds) => addEdge(params, eds));
  }, [setEdges]);

  // Custom Node Change handler to update "value" in data state for input nodes
  const handleNodeDataChange = useCallback((id: string, value: any) => {
    setNodes((nds) => nds.map((node) => {
      if (node.id === id) {
        return { ...node, data: { ...node.data, value } };
      }
      return node;
    }));
  }, [setNodes]);

  // Inject the onChange handler into nodes
  const nodesWithHandlers = useMemo(() => {
    return nodes.map((node) => {
      if (node.type === NodeType.SLIDER || node.type === NodeType.COLOR) {
        return {
          ...node,
          data: {
            ...node.data,
            onChange: (val: any) => handleNodeDataChange(node.id, val),
          },
        };
      }
      return node;
    });
  }, [nodes, handleNodeDataChange]);

  return (
    <div className="flex flex-col h-screen w-screen font-sans">
      
      {/* TOP: Canvas Visualization (55% height) */}
      <div className="h-[55%] border-b-4 border-gray-800 shadow-2xl z-10">
        <CanvasArea shapes={computedShapes} />
      </div>

      {/* BOTTOM: Node Editor (45% height) */}
      <div className="h-[45%] relative bg-gray-900 flex flex-row">
        
        {/* Right Area: React Flow Canvas */}
        <div className="flex-1 h-full w-full">
            <ReactFlowProvider>
                <ReactFlow
                    nodes={nodesWithHandlers}
                    edges={edges}
                    nodeTypes={nodeTypes}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    fitView
                    className="bg-gray-950"
                >
                    <Background color="#333" gap={16} size={1} variant={BackgroundVariant.Dots} />
                    <Controls className="!bg-gray-800 !border-gray-700 [&>button]:!fill-gray-300" />
                </ReactFlow>
            </ReactFlowProvider>
        </div>
      </div>
    </div>
  );
}

export default App;