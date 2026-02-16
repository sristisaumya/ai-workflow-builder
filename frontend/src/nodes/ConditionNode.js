import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id }) => {
  return (
    <BaseNode
      title="Condition"
      targetHandles={[{ id: `${id}-input` }]}
      sourceHandles={[
        { id: `${id}-true` },
        { id: `${id}-false` }
      ]}
    >
      <span>If / Else</span>
    </BaseNode>
  );
};
