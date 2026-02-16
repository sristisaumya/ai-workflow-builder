import { useStore } from './store';

export const PipelineToolbar = () => {
  const addNode = useStore((s) => s.addNode);
  const getNodeID = useStore((s) => s.getNodeID);

  const createNodeOnClick = (type) => {
    const id = getNodeID(type);
    addNode({
      id,
      type,
      position: {
        x: Math.random() * 300,
        y: Math.random() * 300,
      },
      data: {},
    });
  };

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const buttonStyle = {
    padding: '8px 14px',
    marginRight: 10,
    borderRadius: 6,
    border: 'none',
    background: '#0f172a',
    color: 'white',
    cursor: 'pointer',
    fontSize: 14,
  };

  return (
    <div
      style={{
        padding: 12,
        borderBottom: '1px solid #ddd',
        background: '#f8fafc',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {['input', 'text', 'llm', 'output'].map((type) => (
        <button
          key={type}
          draggable
          onDragStart={(e) => onDragStart(e, type)}
          onClick={() => createNodeOnClick(type)}
          style={buttonStyle}
        >
          {type.toUpperCase()}
        </button>
      ))}
    </div>
  );
};
