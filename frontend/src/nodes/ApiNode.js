import { BaseNode } from './BaseNode';

export const ApiNode = ({ id }) => {
  return (
    <BaseNode
      title="API"
      targetHandles={[{ id: `${id}-request` }]}
      sourceHandles={[{ id: `${id}-response` }]}
    >
      <span>API Call</span>
    </BaseNode>
  );
};
