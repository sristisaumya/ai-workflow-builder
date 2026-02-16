
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

export const OutputNode = ({ id }) => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);

  const incoming = edges.find((e) => e.target === id);
  const sourceNode = nodes.find((n) => n.id === incoming?.source);

  return (
    <div style={{ padding: 10, border: '1px solid black', width: 240 }}>
      <strong>Output</strong>

      <div style={{ marginTop: 8 }}>
        {sourceNode?.data?.output || 'No output'}
      </div>

      <Handle type="target" position={Position.Left} id="in" />
    </div>
  );
};
