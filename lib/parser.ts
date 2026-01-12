import { Node, Edge, MarkerType } from "@xyflow/react";

/**
 * Parses plain text into React Flow nodes and edges.
 * Very simple rule-based parser for MVP.
 */
export const parseTextToGraph = (text: string): { nodes: Node[]; edges: Edge[] } => {
    const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);

    const nodes: Node[] = [];
    const edges: Edge[] = [];

    // 1. Create Nodes
    lines.forEach((line, index) => {
        // Simple heuristic for type
        let type = 'default';
        if (index === 0) type = 'input';
        else if (index === lines.length - 1) type = 'output';

        // Check for keywords
        const lower = line.toLowerCase();
        if (lower.startsWith('if ') || lower.includes('?')) {
            // We'll treat this as a decision node visually later, for now standard node
            // In a real implementation, we'd use a custom node type 'decision'
        }

        nodes.push({
            id: `node-${index}`,
            data: { label: line },
            position: { x: 0, y: 0 }, // Layout will handle positions
            type, // 'input', 'default', 'output' are built-in types
            style: {
                background: '#fff',
                border: '1px solid #e5e5e5',
                borderRadius: '12px',
                padding: '10px 20px',
                fontSize: '14px',
                fontWeight: 500,
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
                width: 'auto',
                minWidth: '150px',
                textAlign: 'center',
                color: '#1d1d1f'
            }
        });
    });

    // 2. Create Edges (Sequential for MVP)
    // TODO: Implement 'If/Else' logic branching based on parsing
    for (let i = 0; i < nodes.length - 1; i++) {
        const source = nodes[i];
        const target = nodes[i + 1];

        // Detect branching logic (naive implementation)
        // If current line is "If...", we might want to split edges.
        // For MVP 1.0, we just link linearly to show proof of concept.

        edges.push({
            id: `edge-${i}-${i + 1}`,
            source: source.id,
            target: target.id,
            type: 'smoothstep', // nice orthagonal lines
            animated: true,
            style: { stroke: '#b1b1b7', strokeWidth: 1.5 },
            markerEnd: {
                type: MarkerType.ArrowClosed,
                color: '#b1b1b7',
            },
        });
    }

    return { nodes, edges };
};
