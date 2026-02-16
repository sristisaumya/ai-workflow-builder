// BaseNode.js
import { Handle, Position } from 'reactflow';

export const BaseNode = ({
  title,
  children,
  sourceHandles = [],
  targetHandles = []
}) => {
  return (
    <div style={{ width: 200, border: '1px solid black', padding: 10 }}>
      <div style={{ fontWeight: 'bold', marginBottom: 5 }}>
        {title}
      </div>

      <div>
        {children}
      </div>

      {sourceHandles.map((h) => (
        <Handle
          key={h.id}
          type="source"
          position={Position.Right}
          id={h.id}
        />
      ))}

      {targetHandles.map((h) => (
        <Handle
          key={h.id}
          type="target"
          position={Position.Left}
          id={h.id}
        />
      ))}
    </div>
  );
};
