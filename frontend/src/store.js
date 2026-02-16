import { create } from 'zustand';
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
} from 'reactflow';

let id = 0;
const getId = (type) => `${type}_${id++}`;

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],


  getNodeID: (type) => getId(type),

  addNode: (node) =>
    set({ nodes: [...get().nodes, node] }),

 
  updateNodeData: (id, data) =>
    set({
      nodes: get().nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...data } } : n
      ),
    }),

  onNodesChange: (changes) =>
    set({ nodes: applyNodeChanges(changes, get().nodes) }),

  onEdgesChange: (changes) =>
    set({ edges: applyEdgeChanges(changes, get().edges) }),

  onConnect: (connection) =>
    set({ edges: addEdge(connection, get().edges) }),
}));
