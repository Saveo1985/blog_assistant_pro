import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db, APP_ID } from '../lib/firebase';
import { FileText, Trash2, Calendar, Tag } from 'lucide-react';

interface BlogPost {
    id: string;
    title: string;
    content: string;
    createdAt: any;
    modelUsed: string;
}

export const Library: React.FC = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

    const fetchPosts = async () => {
        try {
            const q = query(collection(db, `apps/${APP_ID}/blogs`), orderBy('createdAt', 'desc'));
            const snapshot = await getDocs(q);
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as BlogPost[];
            setPosts(data);
        } catch (err) {
            console.error("Error fetching library:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleDelete = async (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        if (confirm('Delete this blog post?')) {
            await deleteDoc(doc(db, `apps/${APP_ID}/blogs`, id));
            setPosts(posts.filter(p => p.id !== id));
            if (selectedPost?.id === id) setSelectedPost(null);
        }
    };

    return (
        <div className="flex gap-6 h-[calc(100vh-8rem)]">

            {/* List View */}
            <div className="w-1/3 bg-brand-surface rounded-lg shadow-sm border border-gray-200 overflow-y-auto">
                <div className="p-4 border-b border-gray-100 sticky top-0 bg-white z-10">
                    <h3 className="font-serif text-lg">Saved Content</h3>
                </div>
                {loading ? (
                    <div className="p-4 text-center text-gray-500">Loading...</div>
                ) : posts.length === 0 ? (
                    <div className="p-4 text-center text-gray-500 text-sm">No saved blogs yet.</div>
                ) : (
                    <ul className="divide-y divide-gray-50">
                        {posts.map(post => (
                            <li
                                key={post.id}
                                onClick={() => setSelectedPost(post)}
                                className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors group ${selectedPost?.id === post.id ? 'bg-gray-50 border-l-4 border-brand-primary' : ''}`}
                            >
                                <h4 className="font-medium text-gray-800 line-clamp-1 mb-1">{post.title}</h4>
                                <div className="flex items-center justify-between text-xs text-gray-400">
                                    <span className="flex items-center gap-1">
                                        <Calendar size={12} />
                                        {post.createdAt?.seconds ? new Date(post.createdAt.seconds * 1000).toLocaleDateString() : 'Just now'}
                                    </span>
                                    <button
                                        onClick={(e) => handleDelete(e, post.id)}
                                        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Detail View */}
            <div className="w-2/3 bg-brand-surface rounded-lg shadow-sm border border-gray-200 p-8 overflow-y-auto">
                {selectedPost ? (
                    <article className="prose prose-sm max-w-none">
                        <div className="mb-6 pb-6 border-b border-gray-100">
                            <h1 className="font-serif text-3xl text-gray-900 mb-2">{selectedPost.title}</h1>
                            <div className="flex gap-3 text-xs text-gray-400 font-mono uppercase">
                                <span className="flex items-center gap-1"><Tag size={12} /> {selectedPost.modelUsed || 'AI'}</span>
                            </div>
                        </div>
                        <div className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed">
                            {selectedPost.content}
                        </div>
                    </article>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400">
                        <FileText size={48} className="mb-4 opacity-20" />
                        <p>Select a blog post to view.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
