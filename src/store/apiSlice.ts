import { PayloadAction } from '@reduxjs/toolkit';
import { Nullable } from '../types/types';

export interface ApiState<T> {
    data: Nullable<T>;
    loading: boolean;
    error: Nullable<string>;
    timestamp: Nullable<number>;
}

export const initialApiState = <T>(): ApiState<T> => ({
    data: null,
    loading: false,
    error: null,
    timestamp: null,
});

export interface ApiListState<T> extends ApiState<T[]> {
    pagination: {
        page: number;
        pageSize: number;
        totalCount: number;
        totalPages: number;
    };
}

export const initialApiListState = <T>(): ApiListState<T> => ({
    ...initialApiState<T[]>(),
    pagination: {
        page: 1,
        pageSize: 20,
        totalCount: 0,
        totalPages: 0,
    },
});

// Вспомогательные функции для работы с API состояниями
export const createApiReducer = <T>() => ({
    pending: (state: ApiState<T>) => {
        state.loading = true;
        state.error = null;
    },
    fulfilled: (state: ApiState<T>, action: PayloadAction<T>) => {
        state.loading = false;
        state.data = action.payload;
        state.timestamp = Date.now();
    },
    rejected: (state: ApiState<T>, action: PayloadAction<string>) => {
        state.loading = false;
        state.error = action.payload;
    },
    reset: (state: ApiState<T>) => {
        state.data = null;
        state.loading = false;
        state.error = null;
        state.timestamp = null;
    },
});

export const createApiListReducer = <T>() => ({
    pending: (state: ApiListState<T>) => {
        state.loading = true;
        state.error = null;
    },
    fulfilled: (
        state: ApiListState<T>,
        action: PayloadAction<{
            data: T[];
            page: number;
            pageSize: number;
            totalCount: number;
        }>
    ) => {
        state.loading = false;
        state.data = action.payload.data;
        state.timestamp = Date.now();
        state.pagination = {
            page: action.payload.page,
            pageSize: action.payload.pageSize,
            totalCount: action.payload.totalCount,
            totalPages: Math.ceil(action.payload.totalCount / action.payload.pageSize),
        };
    },
    rejected: (state: ApiListState<T>, action: PayloadAction<string>) => {
        state.loading = false;
        state.error = action.payload;
    },
    reset: (state: ApiListState<T>) => {
        state.data = [];
        state.loading = false;
        state.error = null;
        state.timestamp = null;
        state.pagination = {
            page: 1,
            pageSize: 20,
            totalCount: 0,
            totalPages: 0,
        };
    },
});