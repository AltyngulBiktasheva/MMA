import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from './rootReducer';

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // Игнорируем эти поля в действиях
                ignoredActionPaths: ['payload.timestamp', 'payload.location'],
                ignoredPaths: [
                    'rooms.currentRoom.data.attachments',
                    'bookingRequests.currentBookingRequest.data',
                ],
            },
        }),
});

export type AppDispatch = typeof store.dispatch;