'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Clock, ChevronRight, Edit3 } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { toggleFavorite } from '@/store/videoSlice';
import { Badge, Button } from '@/components/ui';

export default function VideoCard({ video }) {
    const dispatch = useDispatch();

    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 group"
        >
            <div className="relative aspect-video overflow-hidden bg-gray-200">
                <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-2 right-2 flex gap-1">
                    <Badge variant={video.status}>{video.status}</Badge>
                </div>
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        dispatch(toggleFavorite(video.id));
                    }}
                    className="absolute bottom-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors"
                >
                    <Heart
                        className={`w-4 h-4 transition-colors ${video.isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
                    />
                </button>
                <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-[10px] text-white flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {video.duration}
                </div>
            </div>

            <div className="p-4">
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-1">
                    {video.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 min-h-[40px] mb-4">
                    {video.description}
                </p>

                <div className="flex items-center justify-between">
                    <Badge className="bg-blue-50 text-blue-600 border border-blue-100">
                        {video.category}
                    </Badge>
                    <Link href={`/editor/${video.id}`} passHref>
                        <Button size="sm" variant="ghost" className="text-blue-600 hover:text-blue-700 gap-1 pr-0">
                            Edit <Edit3 className="w-3.5 h-3.5" />
                        </Button>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
