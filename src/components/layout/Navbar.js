'use client';
import Link from 'next/link';
import { Play, Video, Layout } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center gap-8">
                        <Link href="/videos" className="flex items-center gap-2">
                            <div className="bg-blue-600 p-1.5 rounded-lg">
                                <Video className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-gray-900">
                                NeuralGarage<span className="text-blue-600">.</span>
                            </span>
                        </Link>

                        <div className="hidden md:flex items-center gap-4">
                            <Link
                                href="/videos"
                                className="text-sm font-medium text-gray-900 border-b-2 border-blue-600 h-16 flex items-center px-1"
                            >
                                Videos
                            </Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 shadow-sm" />
                    </div>
                </div>
            </div>
        </nav>
    );
}
