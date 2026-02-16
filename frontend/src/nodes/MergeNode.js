import { BaseNode } from './BaseNode';

export const MergeNode = ({ id }) => {
  return (
    <BaseNode
      title="Merge"
      targetHandles={[
        { id: `${id}-in1` },
        { id: `${id}-in2` }
      ]}
      sourceHandles={[{ id: `${id}-out` }]}
    >
      <span>Merge inputs</span>
    </BaseNode>
  );
};
