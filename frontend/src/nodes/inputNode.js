import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

export const InputNode = ({ id, data }) => {
  const updateNodeData = useStore((s) => s.updateNodeData);

  return (
    <div style={{ padding: 10, border: '1px solid black', width: 220 }}>
      <strong>Input</strong>

      <input
        value={data?.value || ''}
        placeholder="name"
        onChange={(e) =>
          updateNodeData(id, { value: e.target.value })
        }
        style={{ width: '100%', marginTop: 8 }}
      />

      <Handle
        type="source"
        position={Position.Right}
        id="out"
      />
    </div>
  );
};
