import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import { axiosApiClient } from '../../api/api';
import {
    GetBookingRequestsModel,
    BookingRequestModel,
    CreateBookingRequestModel,
    JsonPatchDocumentOfPatchBookingRequestModel,
    BookingRequestsFilterModel,
    GetFreeRoomsRequest,
    FreeRoomInfo,
} from '../../types/apiTypes';
import { initialApiListState, createApiListReducer, initialApiState, createApiReducer } from '../apiSlice';
import { Nullable } from '../../types/types';

// Thunks
export const fetchBookingRequests = createAsyncThunk(
    'bookingRequests/fetchBookingRequests',
    async (params: GetBookingRequestsModel, { rejectWithValue }) => {
        try {
            const response = await axiosApiClient.getBookingRequests(params);
            return {
                data: response.bookingRequests,
                page: params.page as number,
                pageSize: params.pageSize as number,
                totalCount: parseInt(response.count as string, 10),
            };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchBookingRequest = createAsyncThunk(
    'bookingRequests/fetchBookingRequest',
    async (bookingRequestId: number, { rejectWithValue }) => {
        try {
            return await axiosApiClient.getBookingRequest(bookingRequestId);
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const createBookingRequest = createAsyncThunk(
    'bookingRequests/createBookingRequest',
    async (bookingRequestData: CreateBookingRequestModel, { rejectWithValue }) => {
        try {
            await axiosApiClient.createBookingRequest(bookingRequestData);
            return bookingRequestData;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const updateBookingRequest = createAsyncThunk(
    'bookingRequests/updateBookingRequest',
    async ({ bookingRequestId, patchDocument }: {
        bookingRequestId: number;
        patchDocument: JsonPatchDocumentOfPatchBookingRequestModel;
    }, { rejectWithValue }) => {
        try {
            await axiosApiClient.updateBookingRequest(bookingRequestId, patchDocument);
            return { bookingRequestId, patchDocument };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchAvailableRooms = createAsyncThunk(
    'bookingRequests/fetchAvailableRooms',
    async (params: GetFreeRoomsRequest, { rejectWithValue }) => {
        try {
            return await axiosApiClient.getAvailableForBookingRooms(params);
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

interface BookingRequestsState {
    bookingRequestsList: ReturnType<typeof initialApiListState<BookingRequestModel>>;
    currentBookingRequest: ReturnType<typeof initialApiState<BookingRequestModel>>;
    availableRooms: ReturnType<typeof initialApiState<FreeRoomInfo[]>>;
    filters: Nullable<BookingRequestsFilterModel>;
}

const initialState: BookingRequestsState = {
    bookingRequestsList: initialApiListState<BookingRequestModel>(),
    currentBookingRequest: initialApiState<BookingRequestModel>(),
    availableRooms: initialApiState<FreeRoomInfo[]>(),
    filters: null,
};

const bookingRequestsSlice = createSlice({
    name: 'bookingRequests',
    initialState,
    reducers: {
        setBookingFilters: (state, action: PayloadAction<Nullable<BookingRequestsFilterModel>>) => {
            state.filters = action.payload;
        },
        resetBookingFilters: (state) => {
            state.filters = null;
        },
        resetCurrentBookingRequest: (state) => {
            state.currentBookingRequest = initialApiState<BookingRequestModel>();
        },
        resetAvailableRooms: (state) => {
            state.availableRooms = initialApiState<FreeRoomInfo[]>();
        },
    },
    extraReducers: (builder) => {
        // fetchBookingRequests
        builder.addCase(fetchBookingRequests.pending, (state) => {
            createApiListReducer<BookingRequestModel>().pending(state.bookingRequestsList);
        });
        builder.addCase(fetchBookingRequests.fulfilled, (state, action) => {
            createApiListReducer<BookingRequestModel>().fulfilled(state.bookingRequestsList, action);
        });
        builder.addCase(fetchBookingRequests.rejected, (state, action) => {
            createApiListReducer<BookingRequestModel>().rejected(state.bookingRequestsList, {
                ...action,
                payload: action.payload as string,
            });
        });

        // fetchBookingRequest
        builder.addCase(fetchBookingRequest.pending, (state) => {
            createApiReducer<BookingRequestModel>().pending(state.currentBookingRequest);
        });
        builder.addCase(fetchBookingRequest.fulfilled, (state, action) => {
            createApiReducer<BookingRequestModel>().fulfilled(state.currentBookingRequest, action);
        });
        builder.addCase(fetchBookingRequest.rejected, (state, action) => {
            createApiReducer<BookingRequestModel>().rejected(state.currentBookingRequest, {
                ...action,
                payload: action.payload as string,
            });
        });

        // createBookingRequest
        builder.addCase(createBookingRequest.pending, (state) => {
            state.bookingRequestsList.loading = true;
            state.bookingRequestsList.error = null;
        });
        builder.addCase(createBookingRequest.fulfilled, (state) => {
            state.bookingRequestsList.loading = false;
        });
        builder.addCase(createBookingRequest.rejected, (state, action) => {
            state.bookingRequestsList.loading = false;
            state.bookingRequestsList.error = action.payload as string;
        });

        // fetchAvailableRooms
        builder.addCase(fetchAvailableRooms.pending, (state) => {
            createApiReducer<FreeRoomInfo[]>().pending(state.availableRooms);
        });
        builder.addCase(fetchAvailableRooms.fulfilled, (state, action) => {
            createApiReducer<FreeRoomInfo[]>().fulfilled(state.availableRooms, action);
        });
        builder.addCase(fetchAvailableRooms.rejected, (state, action) => {
            createApiReducer<FreeRoomInfo[]>().rejected(state.availableRooms, {
                ...action,
                payload: action.payload as string,
            });
        });
    },
});

export const {
    setBookingFilters,
    resetBookingFilters,
    resetCurrentBookingRequest,
    resetAvailableRooms,
} = bookingRequestsSlice.actions;
export default bookingRequestsSlice.reducer;