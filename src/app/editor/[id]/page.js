'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { ChevronLeft, Save, Loader2, Tag, Info, Monitor, Play } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import { Badge, Button, Input } from '@/components/ui';
import { updateVideo } from '@/store/videoSlice';

export default function VideoEditorPage() {
    const { id } = useParams();
    const router = useRouter();
    const dispatch = useDispatch();
    const { videos } = useSelector((state) => state.videos);

    const video = videos.find((v) => v.id === id);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: '',
        tags: []
    });
    const [isSaving, setIsSaving] = useState(false);
    const [tagInput, setTagInput] = useState('');

    useEffect(() => {
        if (video) {
            setFormData(prev => {
                // Only update if current data differs from video
                if (prev.title === video.title &&
                    prev.description === video.description &&
                    prev.status === video.status &&
                    JSON.stringify(prev.tags) === JSON.stringify(video.tags || [])) {
                    return prev;
                }
                return {
                    title: video.title,
                    description: video.description,
                    status: video.status,
                    tags: video.tags || []
                };
            });
        }
    }, [video]);

    if (!video) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <h1 className="text-2xl font-bold">Video not found</h1>
                <Link href="/videos" className="text-blue-600 mt-4 hover:underline">Return to Library</Link>
            </div>
        );
    }

    const handleSave = async (e) => {
        e.preventDefault();
        setIsSaving(true);

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        dispatch(updateVideo({
            id: video.id,
            ...formData
        }));

        setIsSaving(false);
        router.push('/videos');
    };

    const addTag = (e) => {
        if (e.key === 'Enter' && tagInput.trim()) {
            e.preventDefault();
            if (!formData.tags.includes(tagInput.trim())) {
                setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
            }
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove) => {
        setFormData({
            ...formData,
            tags: formData.tags.filter(tag => tag !== tagToRemove)
        });
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />

            <main className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                <div className="mb-6">
                    <Link
                        href="/videos"
                        className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4 mr-1" />
                        Back to Library
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                        >
                            <div className="relative aspect-video bg-black group cursor-pointer">
                                <img
                                    src={video.thumbnail}
                                    alt={video.title}
                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                />
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30">
                                        <Play className="w-8 h-8 text-white fill-white" />
                                    </div>
                                </div>
                                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                                    <Badge className="bg-black/60 backdrop-blur-md text-white border-transparent">
                                        {video.duration}
                                    </Badge>
                                    <Badge variant={formData.status}>
                                        {formData.status}
                                    </Badge>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex items-center gap-2 mb-4 text-gray-400">
                                    <Monitor className="w-4 h-4" />
                                    <span className="text-xs font-semibold uppercase tracking-wider">Editor Preview</span>
                                </div>
                                <h1 className="text-2xl font-bold text-gray-900 mb-2">{formData.title}</h1>
                                <p className="text-gray-500 text-sm leading-relaxed">{formData.description}</p>
                            </div>
                        </motion.div>

                        {/* Tags Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <Tag className="w-4 h-4 text-blue-600" />
                                <h2 className="font-semibold text-gray-900">Tags & SEO</h2>
                            </div>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {formData.tags.map(tag => (
                                    <Badge
                                        key={tag}
                                        className="bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-700 cursor-pointer transition-colors group"
                                        onClick={() => removeTag(tag)}
                                    >
                                        #{tag}
                                        <span className="ml-1 opacity-0 group-hover:opacity-100 text-[10px]">✕</span>
                                    </Badge>
                                ))}
                            </div>
                            <Input
                                placeholder="Add a tag and press Enter..."
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                onKeyDown={addTag}
                                className="bg-gray-50 border-dashed"
                            />
                        </motion.div>
                    </div>

                    {/* Sidebar Area */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24"
                        >
                            <form onSubmit={handleSave} className="space-y-6">
                                <div className="flex items-center gap-2 mb-2">
                                    <Info className="w-4 h-4 text-blue-600" />
                                    <h2 className="font-semibold text-gray-900">Video Details</h2>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase">Video Title</label>
                                    <Input
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase">Description</label>
                                    <textarea
                                        className="flex min-h-[120px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase">Publishing Status</label>
                                    <select
                                        className="flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    >
                                        <option value="Draft">Draft</option>
                                        <option value="Edited">Edited</option>
                                        <option value="Published">Published</option>
                                    </select>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full gap-2 py-6 text-base"
                                    disabled={isSaving}
                                >
                                    {isSaving ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Saving Changes...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="w-5 h-5" />
                                            Save Changes
                                        </>
                                    )}
                                </Button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </main>
        </div>
    );
}
