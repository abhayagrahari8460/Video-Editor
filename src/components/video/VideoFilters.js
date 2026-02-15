'use client';
import { Search, Filter } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery, setFilterStatus } from '@/store/videoSlice';
import { Input, Button } from '@/components/ui';

export default function VideoFilters() {
    const dispatch = useDispatch();
    const { searchQuery, filterStatus } = useSelector((state) => state.videos);

    const statuses = ['All', 'Draft', 'Edited', 'Published'];

    return (
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                    placeholder="Search videos by name..."
                    className="pl-10"
                    value={searchQuery} 
                    onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 w-full md:w-auto">
                <div className="flex items-center gap-1.5 mr-2 text-sm font-medium text-gray-500 whitespace-nowrap">
                    <Filter className="w-4 h-4" />
                    <span>Status:</span>
                </div>
                {statuses.map((status) => (
                    <Button
                        key={status}
                        variant={filterStatus === status ? 'primary' : 'ghost'}
                        size="sm"
                        onClick={() => dispatch(setFilterStatus(status))}
                        className="whitespace-nowrap"
                    >
                        {status}
                    </Button>
                ))}
            </div>
        </div>
    );
}
