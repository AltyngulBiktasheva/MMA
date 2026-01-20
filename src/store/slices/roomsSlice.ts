import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import { axiosApiClient } from '../../api/api';
import {
    GetRoomsModel,
    RoomModel,
    CreateRoomModel,
    JsonPatchDocumentOfPatchRoomModel,
    RoomsFilterModel,
    RoomScheduleModel,
    AutocompleteRoomResponseModel,
} from '../../types/apiTypes';
import { initialApiListState, createApiListReducer, initialApiState, createApiReducer } from '../apiSlice';
import { Nullable } from '../../types/types';

// Thunks
export const fetchRooms = createAsyncThunk(
    'rooms/fetchRooms',
    async (params: GetRoomsModel, { rejectWithValue }) => {
        try {
            const response = await axiosApiClient.getRooms(params);
            return {
                data: response.rooms,
                page: params.page as number,
                pageSize: params.pageSize as number,
                totalCount: response.totalCount,
            };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchRoom = createAsyncThunk(
    'rooms/fetchRoom',
    async (roomId: number | string, { rejectWithValue }) => {
        try {
            return await axiosApiClient.getRoom(roomId);
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const createRoom = createAsyncThunk(
    'rooms/createRoom',
    async (roomData: CreateRoomModel, { rejectWithValue }) => {
        try {
            await axiosApiClient.createRoom(roomData);
            return roomData;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const updateRoom = createAsyncThunk(
    'rooms/updateRoom',
    async ({ roomId, patchDocument }: { roomId: number; patchDocument: JsonPatchDocumentOfPatchRoomModel }, { rejectWithValue }) => {
        try {
            await axiosApiClient.updateRoom(roomId, patchDocument);
            return { roomId, patchDocument };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const exportRooms = createAsyncThunk(
    'rooms/exportRooms',
    async (_, { rejectWithValue }) => {
        try {
            return await axiosApiClient.exportRooms();
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchRoomSchedule = createAsyncThunk(
    'rooms/fetchRoomSchedule',
    async ({ roomId, date }: { roomId?: number; date?: string }, { rejectWithValue }) => {
        try {
            const response = await axiosApiClient.getRoomSchedule(roomId, date);
            return {
                schedule: response.scheduleModels,
                roomId,
                date
            };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const autocompleteRoom = createAsyncThunk(
    'rooms/autocompleteRoom',
    async (roomName: string, { rejectWithValue }) => {
        try {
            return await axiosApiClient.autocompleteRoom(roomName);
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);



interface RoomsState {
    roomsList: ReturnType<typeof initialApiListState<RoomModel>>;
    currentRoom: ReturnType<typeof initialApiState<RoomModel>>;
    roomSchedule: ReturnType<typeof initialApiListState<RoomScheduleModel>> & {
        roomId?: number;
        date?: string;
    };
    autocompleteResults: ReturnType<typeof initialApiListState<AutocompleteRoomResponseModel>>;
    filters: Nullable<RoomsFilterModel>;
}

const initialState: RoomsState = {
    roomsList: initialApiListState<RoomModel>(),
    currentRoom: initialApiState<RoomModel>(),
    roomSchedule: {
        ...initialApiListState<RoomScheduleModel>(),
        roomId: undefined,
        date: undefined,
    },
    autocompleteResults: initialApiListState<AutocompleteRoomResponseModel>(),
    filters: null,
};

const roomsSlice = createSlice({
    name: 'rooms',
    initialState,
    reducers: {
        setRoomFilters: (state, action: PayloadAction<Nullable<RoomsFilterModel>>) => {
            state.filters = action.payload;
        },
        resetRoomFilters: (state) => {
            state.filters = null;
        },
        resetCurrentRoom: (state) => {
            state.currentRoom = initialApiState<RoomModel>();
        },
        resetRoomSchedule: (state) => {
            state.roomSchedule = {
                ...initialApiListState<RoomScheduleModel>(),
                roomId: undefined,
                date: undefined,
            };
        },
        resetAutocompleteResults: (state) => {
            state.autocompleteResults = initialApiListState<AutocompleteRoomResponseModel>();
        },
    },
    extraReducers: (builder) => {
        // fetchRooms
        builder.addCase(fetchRooms.pending, (state) => {
            createApiListReducer<RoomModel>().pending(state.roomsList);
        });
        builder.addCase(fetchRooms.fulfilled, (state, action) => {
            createApiListReducer<RoomModel>().fulfilled(state.roomsList, action);
        });
        builder.addCase(fetchRooms.rejected, (state, action) => {
            createApiListReducer<RoomModel>().rejected(state.roomsList, {
                ...action,
                payload: action.payload as string,
            });
        });

        // fetchRoom
        builder.addCase(fetchRoom.pending, (state) => {
            createApiReducer<RoomModel>().pending(state.currentRoom);
        });
        builder.addCase(fetchRoom.fulfilled, (state, action) => {
            createApiReducer<RoomModel>().fulfilled(state.currentRoom, action);
        });
        builder.addCase(fetchRoom.rejected, (state, action) => {
            createApiReducer<RoomModel>().rejected(state.currentRoom, {
                ...action,
                payload: action.payload as string,
            });
        });

        // createRoom
        builder.addCase(createRoom.pending, (state) => {
            state.roomsList.loading = true;
            state.roomsList.error = null;
        });
        builder.addCase(createRoom.fulfilled, (state) => {
            state.roomsList.loading = false;
        });
        builder.addCase(createRoom.rejected, (state, action) => {
            state.roomsList.loading = false;
            state.roomsList.error = action.payload as string;
        });

        // updateRoom
        builder.addCase(updateRoom.pending, (state) => {
            state.currentRoom.loading = true;
            state.currentRoom.error = null;
        });
        builder.addCase(updateRoom.fulfilled, (state, action) => {
            state.currentRoom.loading = false;
            if (state.currentRoom.data && state.currentRoom.data.id === action.payload.roomId) {
                // Обновляем данные текущей комнаты
                state.currentRoom.data = {
                    ...state.currentRoom.data,
                    // Здесь нужно применить патч-документ к данным
                    // В реальном приложении нужно обработать патч
                };
            }
            // Обновляем комнату в списке если она там есть
            if (state.roomsList.data) {
                const index = state.roomsList.data.findIndex(room => room.id === action.payload.roomId);
                if (index !== -1) {
                    // Аналогично обновляем данные
                }
            }
        });
        builder.addCase(updateRoom.rejected, (state, action) => {
            state.currentRoom.loading = false;
            state.currentRoom.error = action.payload as string;
        });

        // fetchRoomSchedule
        builder.addCase(fetchRoomSchedule.pending, (state) => {
            state.roomSchedule.loading = true;
            state.roomSchedule.error = null;
        });
        builder.addCase(fetchRoomSchedule.fulfilled, (state, action) => {
            state.roomSchedule.loading = false;
            state.roomSchedule.data = action.payload.schedule;
            state.roomSchedule.roomId = action.payload.roomId;
            state.roomSchedule.date = action.payload.date;
        });
        builder.addCase(fetchRoomSchedule.rejected, (state, action) => {
            state.roomSchedule.loading = false;
            state.roomSchedule.error = action.payload as string;
        });

        // autocompleteRoom
        builder.addCase(autocompleteRoom.pending, (state) => {
            state.autocompleteResults.loading = true;
            state.autocompleteResults.error = null;
        });
        builder.addCase(autocompleteRoom.fulfilled, (state, action) => {
            state.autocompleteResults.loading = false;
            state.autocompleteResults.data = action.payload;
        });
        builder.addCase(autocompleteRoom.rejected, (state, action) => {
            state.autocompleteResults.loading = false;
            state.autocompleteResults.error = action.payload as string;
        });
    },
});

export const { setRoomFilters, resetRoomFilters, resetCurrentRoom, resetRoomSchedule, resetAutocompleteResults } = roomsSlice.actions;
export default roomsSlice.reducer;