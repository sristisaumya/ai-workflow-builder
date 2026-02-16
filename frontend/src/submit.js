import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);

  const handleSubmit = async () => {
    if (nodes.length === 0) {
      alert('Pipeline is empty');
      return;
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nodes: nodes.map((n) => ({
            id: n.id,
            type: n.type,
            data: n.data ?? {},
          })),
          edges: edges.map((e) => ({
            source: e.source,
            target: e.target,
          })),
        }),
      });

      const data = await response.json();

      alert(
        `Pipeline parsed successfully!\n\n` +
        `Nodes: ${data.num_nodes}\n` +
        `Edges: ${data.num_edges}\n` +
        `Is DAG: ${data.is_dag}`
      );
    } catch (error) {
      alert('Error connecting to backend');
      console.error(error);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
      <button
        onClick={handleSubmit}
        style={{
          padding: '8px 16px',
          borderRadius: 6,
          border: 'none',
          background: '#0f172a',
          color: 'white',
          cursor: 'pointer',
        }}
      >
        Submit
      </button>
    </div>
  );
};


