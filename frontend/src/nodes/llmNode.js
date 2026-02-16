
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import { useEffect } from 'react';

export const LLMNode = ({ id }) => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const updateNodeData = useStore((s) => s.updateNodeData);

  const textEdge = edges.find((e) => e.target === id);
  const textNode = nodes.find((n) => n.id === textEdge?.source);

  const inputEdge = edges.find(
    (e) => e.target === textNode?.id
  );
  const inputNode = nodes.find(
    (n) => n.id === inputEdge?.source
  );

  let result = textNode?.data?.text || '';

  if (inputNode?.data?.value) {
    result = result.replace(
      '{{name}}',
      inputNode.data.value
    );
  }

  // SAVE RESULT TO STORE 
  useEffect(() => {
    updateNodeData(id, { output: result });
  }, [result, id, updateNodeData]);

  return (
    <div style={{ padding: 10, border: '1px solid black', width: 240 }}>
      <strong>LLM</strong>

      <div style={{ marginTop: 8 }}>
        {result || 'Processing...'}
      </div>

      <Handle type="target" position={Position.Left} id="in" />
      <Handle type="source" position={Position.Right} id="out" />
    </div>
  );
};
