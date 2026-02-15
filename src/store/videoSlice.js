import { createSlice } from '@reduxjs/toolkit';
import { mockVideos } from '@/data/mockVideos';

const initialState = {
    videos: mockVideos,
    filterStatus: 'All',
    searchQuery: '',
    loading: false,
};

const videoSlice = createSlice({
    name: 'videos',
    initialState,
    reducers: {
        setVideos: (state, action) => {
            state.videos = action.payload;
            if (typeof window !== 'undefined') {
                localStorage.setItem('videos', JSON.stringify(action.payload));
            }
        },
        updateVideo: (state, action) => {
            const index = state.videos.findIndex(v => v.id === action.payload.id);
            if (index !== -1) {
                state.videos[index] = { ...state.videos[index], ...action.payload };
                if (typeof window !== 'undefined') {
                    localStorage.setItem('videos', JSON.stringify(state.videos));
                }
            }
        },
        toggleFavorite: (state, action) => {
            const video = state.videos.find(v => v.id === action.payload);
            if (video) {
                video.isFavorite = !video.isFavorite;
                if (typeof window !== 'undefined') {
                    localStorage.setItem('videos', JSON.stringify(state.videos));
                }
            }
        },
        setFilterStatus: (state, action) => {
            state.filterStatus = action.payload;
        },
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        }
    },
});

export const {
    setVideos,
    updateVideo,
    toggleFavorite,
    setFilterStatus,
    setSearchQuery,
    setLoading
} = videoSlice.actions;

export default videoSlice.reducer;
