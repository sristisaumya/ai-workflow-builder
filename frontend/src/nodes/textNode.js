
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

export const TextNode = ({ id, data }) => {
  const updateNodeData = useStore((s) => s.updateNodeData);

  return (
    <div style={{ padding: 10, border: '1px solid black', width: 240 }}>
      <strong>Text</strong>

      <textarea
        value={data?.text || ''}
        placeholder="Hello {{name}}"
        onChange={(e) =>
          updateNodeData(id, { text: e.target.value })
        }
        style={{ width: '100%', marginTop: 8 }}
      />

      <Handle
        type="target"
        position={Position.Left}
        id="in"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="out"
      />
    </div>
  );
};
