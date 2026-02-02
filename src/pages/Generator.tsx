import React, { useState } from 'react';
import { Sparkles, Copy, FileText, Save } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, APP_ID } from '../lib/firebase';

export const Generator: React.FC = () => {
    const [topic, setTopic] = useState('');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [mode, setMode] = useState<'flash' | 'pro'>('flash');

    const handleGenerate = async () => {
        if (!topic) return;
        setLoading(true);
        setResult('');

        try {
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: `Write a professional blog post about: ${topic}. Structure it with H2 headings and bullet points.`,
                    modelType: mode
                }),
            });

            const data = await response.json();
            if (data.result) {
                setResult(data.result);
            } else {
                alert('Error: ' + data.error);
            }
        } catch (error) {
            console.error(error);
            alert('Failed to connect to AI engine.');
        } finally {
            setLoading(false);
        }
    };

    // --- NEW: SAVE FUNCTION ---
    const handleSave = async () => {
        if (!result || !topic) return;
        setSaving(true);
        try {
            // RULE: apps/{APP_ID}/blogs
            await addDoc(collection(db, `apps/${APP_ID}/blogs`), {
                title: topic,
                content: result,
                modelUsed: mode,
                createdAt: serverTimestamp(),
                tags: ['AI Generated']
            });
            alert('Blog post saved to Library!');
        } catch (error) {
            console.error("Save Error:", error);
            alert('Failed to save document.');
        } finally {
            setSaving(false);
        }
    };
    // --------------------------

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-8rem)]">

            {/* LEFT: Controls */}
            <div className="bg-brand-surface p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col">
                <div className="mb-6">
                    <h2 className="text-2xl font-serif mb-2">Content Generator</h2>
                    <p className="text-gray-500 text-sm">Powered by Gemini 3.</p>
                </div>

                <div className="space-y-4 flex-1">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Blog Topic</label>
                        <textarea
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:border-brand-primary focus:ring-1 focus:ring-brand-primary resize-none"
                            placeholder="E.g., The future of SEO in 2025..."
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-gray-700">Model:</span>
                        <button
                            onClick={() => setMode('flash')}
                            className={`px-3 py-1 rounded text-sm border ${mode === 'flash' ? 'bg-gray-800 text-brand-primary border-gray-800' : 'bg-white text-gray-600 border-gray-300'}`}
                        >
                            Flash (Fast)
                        </button>
                        <button
                            onClick={() => setMode('pro')}
                            className={`px-3 py-1 rounded text-sm border ${mode === 'pro' ? 'bg-gray-800 text-brand-primary border-gray-800' : 'bg-white text-gray-600 border-gray-300'}`}
                        >
                            Pro (Deep)
                        </button>
                    </div>
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={loading || !topic}
                    className="mt-6 w-full bg-brand-primary text-black font-bold py-3 rounded-lg hover:brightness-110 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                    {loading ? (
                        <span className="animate-pulse">Processing...</span>
                    ) : (
                        <>
                            <Sparkles size={20} /> Generate Content
                        </>
                    )}
                </button>
            </div>

            {/* RIGHT: Output */}
            <div className="bg-brand-surface p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col relative overflow-hidden">
                {result ? (
                    <>
                        <div className="absolute top-4 right-4 flex gap-2 z-10">
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="flex items-center gap-2 bg-brand-dark text-white px-3 py-1.5 rounded text-sm hover:bg-black transition-colors"
                            >
                                {saving ? <span className="animate-spin">...</span> : <Save size={16} />}
                                Save
                            </button>
                            <button className="p-2 text-gray-400 hover:text-brand-primary bg-white border rounded shadow-sm" title="Copy">
                                <Copy size={20} />
                            </button>
                        </div>
                        <div className="prose prose-sm max-w-none overflow-y-auto pr-2 custom-scrollbar mt-8 h-full">
                            <pre className="whitespace-pre-wrap font-sans text-gray-700">{result}</pre>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                        <FileText size={48} className="mb-4 opacity-20" />
                        <p>AI Output will appear here.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
