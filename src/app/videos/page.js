'use client';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, AlertCircle } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import VideoCard from '@/components/video/VideoCard';
import VideoFilters from '@/components/video/VideoFilters';
import { VideoCardSkeleton } from '@/components/ui/Skeleton';
import { setLoading } from '@/store/videoSlice';

export default function VideoLibraryPage() {
    const dispatch = useDispatch();
    const { videos, filterStatus, searchQuery, loading } = useSelector((state) => state.videos);

    // Simulate initial load
    useEffect(() => {
        dispatch(setLoading(true));
        const timer = setTimeout(() => {
            dispatch(setLoading(false));
        }, 800);
        return () => clearTimeout(timer);
    }, [dispatch]);

    const filteredVideos = videos.filter((video) => {
        const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = filterStatus === 'All' || video.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                <header className="mb-8">
                    <div className="flex items-center gap-2 mb-2">
                        <LayoutGrid className="w-5 h-5 text-blue-600" />
                        <h1 className="text-3xl font-bold text-gray-900">Your Video Library</h1>
                    </div>
                    <p className="text-gray-500">Manage, edit, and organize your neural garage creations.</p>
                </header>

                <VideoFilters />

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <VideoCardSkeleton key={i} />
                        ))}
                    </div>
                ) : filteredVideos.length > 0 ? (
                    <motion.div
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        <AnimatePresence>
                            {filteredVideos.map((video) => (
                                <motion.div
                                    key={video.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <VideoCard video={video} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center justify-center py-20 text-center"
                    >
                        <div className="bg-gray-100 p-4 rounded-full mb-4">
                            <AlertCircle className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">No videos found</h3>
                        <p className="text-gray-500 mt-1 max-w-xs">
                            We couldn&apos;t find any videos matching your search or filter criteria.
                        </p>
                    </motion.div>
                )}
            </main>
        </div>
    );
}
