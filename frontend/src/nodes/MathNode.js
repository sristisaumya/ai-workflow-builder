import { BaseNode } from './BaseNode';

export const MathNode = ({ id }) => {
  return (
    <BaseNode
      title="Math"
      targetHandles={[{ id: `${id}-a` }, { id: `${id}-b` }]}
      sourceHandles={[{ id: `${id}-result` }]}
    >
      <span>Add / Subtract</span>
    </BaseNode>
  );
};
