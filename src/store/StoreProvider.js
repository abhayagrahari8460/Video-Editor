'use client';
import { Provider, useDispatch } from 'react-redux';
import { store } from './store';
import { useEffect } from 'react';
import { setVideos } from './videoSlice';

function HydrationWrapper({ children }) {
    const dispatch = useDispatch();

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const savedVideos = localStorage.getItem('videos');
            if (savedVideos) {
                try {
                    dispatch(setVideos(JSON.parse(savedVideos)));
                } catch (e) {
                    console.error('Failed to parse videos from localStorage', e);
                }
            }
        }
    }, [dispatch]);

    return children;
}

export default function StoreProvider({ children }) {
    return (
        <Provider store={store}>
            <HydrationWrapper>{children}</HydrationWrapper>
        </Provider>
    );
}
