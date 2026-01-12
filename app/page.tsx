"use client";

import { useState, useCallback } from "react";
import {
    ReactFlow,
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    addEdge,
    Connection,
    Edge,
    MarkerType
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { parseTextToGraph } from "@/lib/parser";
import { getLayoutedElements } from "@/lib/layout";
import { Maximize2, RotateCcw, Download, Sparkles } from "lucide-react";

// Initial placeholder text
const INITIAL_TEXT = `Start process
Check user input
If valid then proceed
Else show error
Wait for confirmation
End process`;

const nodeTypes = {}; // We can add custom node types here later

export default function Home() {
    const [inputText, setInputText] = useState(INITIAL_TEXT);
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    const onConnect = useCallback(
        (params: Connection) => setEdges((eds) => addEdge(params, eds)),
        [setEdges],
    );

    const handleGenerate = useCallback(() => {
        // 1. Parse text to graph
        const { nodes: newNodes, edges: newEdges } = parseTextToGraph(inputText);

        // 2. Apply auto-layout
        const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
            newNodes,
            newEdges
        );

        setNodes(layoutedNodes);
        setEdges(layoutedEdges);
    }, [inputText, setNodes, setEdges]);

    // Initial generation on load (optional, can result in empty state if preferred)
    // useEffect(() => { handleGenerate() }, []);

    return (
        <main className="flex h-screen w-full flex-row bg-[#FBFBFD] text-[#1D1D1F]">
            {/* LEFT SIDEBAR: Text Input */}
            <aside className="w-1/3 min-w-[320px] max-w-[480px] flex flex-col border-r border-gray-200 bg-white/50 backdrop-blur-xl z-10 shadow-sm transition-all duration-300">
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                    <h1 className="text-xl font-semibold tracking-tight">Workflow Maker</h1>
                    <div className="flex gap-2">
                        <button
                            className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                            title="Reset"
                            onClick={() => setInputText(INITIAL_TEXT)}
                        >
                            <RotateCcw size={18} />
                        </button>
                    </div>
                </div>

                <div className="flex-1 p-4 overflow-hidden">
                    <textarea
                        className="w-full h-full resize-none bg-transparent border-0 focus:ring-0 p-2 font-mono text-sm text-gray-600 focus:text-gray-900 placeholder:text-gray-300 outline-none"
                        placeholder="Type your workflow steps here..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        spellCheck={false}
                    />
                </div>

                <div className="p-6 border-t border-gray-100 bg-white/80">
                    <button
                        onClick={handleGenerate}
                        className="w-full py-3 px-4 bg-[#0071e3] hover:bg-[#0077ED] text-white font-medium rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                        <Sparkles size={18} />
                        Generate Workflow
                    </button>
                </div>
            </aside>

            {/* RIGHT CANVAS: Workflow Visualization */}
            <section className="flex-1 h-full relative bg-[#F5F5F7]">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    nodeTypes={nodeTypes}
                    fitView
                    className="bg-dot-pattern"
                    proOptions={{ hideAttribution: true }}
                >
                    <Background gap={16} size={0.5} color="#E5E5E5" />
                    <Controls className="bg-white border border-gray-100 shadow-xl rounded-lg overflow-hidden !m-4" />
                </ReactFlow>

                {/* Floating Action Bar */}
                <div className="absolute top-4 right-4 flex gap-2">
                    <button className="glass-panel p-2 rounded-lg text-gray-500 hover:text-gray-900 transition-colors shadow-sm">
                        <Download size={20} />
                    </button>
                </div>

                {/* Empty State Overlay */}
                {nodes.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center space-y-2 opacity-40">
                            <div className="w-12 h-12 rounded-xl border-2 border-dashed border-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500 font-medium">Ready to generate</p>
                            <p className="text-sm text-gray-400">Type your steps and click Generate</p>
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
}
