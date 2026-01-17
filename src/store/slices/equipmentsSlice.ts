import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import { axiosApiClient } from '../../api/api';
import {
    GetEquipmentsModel,
    EquipmentModel,
    CreateEquipmentModel,
    JsonPatchDocumentOfPatchEquipmentModel,
    EquipmentsFilterModel,
} from '../../types/apiTypes';
import { initialApiListState, createApiListReducer, initialApiState, createApiReducer } from '../apiSlice';
import { Nullable } from '../../types/types';

// Thunks
export const fetchEquipments = createAsyncThunk(
    'equipments/fetchEquipments',
    async (params: GetEquipmentsModel, { rejectWithValue }) => {
        try {
            const response = await axiosApiClient.getEquipments(params);
            return {
                data: response.equipments,
                page: params.page as number,
                pageSize: params.pageSize as number,
                totalCount: parseInt(response.count as string, 10),
            };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchEquipment = createAsyncThunk(
    'equipments/fetchEquipment',
    async (equipmentId: number, { rejectWithValue }) => {
        try {
            return await axiosApiClient.getEquipment(equipmentId);
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const createEquipment = createAsyncThunk(
    'equipments/createEquipment',
    async (equipmentData: CreateEquipmentModel, { rejectWithValue }) => {
        try {
            await axiosApiClient.createEquipment(equipmentData);
            return equipmentData;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const updateEquipment = createAsyncThunk(
    'equipments/updateEquipment',
    async ({ equipmentId, patchDocument }: {
        equipmentId: number;
        patchDocument: JsonPatchDocumentOfPatchEquipmentModel;
    }, { rejectWithValue }) => {
        try {
            await axiosApiClient.updateEquipment(equipmentId, patchDocument);
            return { equipmentId, patchDocument };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const exportEquipments = createAsyncThunk(
    'equipments/exportEquipments',
    async (_, { rejectWithValue }) => {
        try {
            return await axiosApiClient.exportEquipments();
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

interface EquipmentsState {
    equipmentsList: ReturnType<typeof initialApiListState<EquipmentModel>>;
    currentEquipment: ReturnType<typeof initialApiState<EquipmentModel>>;
    filters: Nullable<EquipmentsFilterModel>;
}

const initialState: EquipmentsState = {
    equipmentsList: initialApiListState<EquipmentModel>(),
    currentEquipment: initialApiState<EquipmentModel>(),
    filters: null,
};

const equipmentsSlice = createSlice({
    name: 'equipments',
    initialState,
    reducers: {
        setEquipmentsFilters: (state, action: PayloadAction<Nullable<EquipmentsFilterModel>>) => {
            state.filters = action.payload;
        },
        resetEquipmentsFilters: (state) => {
            state.filters = null;
        },
        resetCurrentEquipment: (state) => {
            state.currentEquipment = initialApiState<EquipmentModel>();
        },
    },
    extraReducers: (builder) => {
        // fetchEquipments
        builder.addCase(fetchEquipments.pending, (state) => {
            createApiListReducer<EquipmentModel>().pending(state.equipmentsList);
        });
        builder.addCase(fetchEquipments.fulfilled, (state, action) => {
            createApiListReducer<EquipmentModel>().fulfilled(state.equipmentsList, action);
        });
        builder.addCase(fetchEquipments.rejected, (state, action) => {
            createApiListReducer<EquipmentModel>().rejected(state.equipmentsList, {
                ...action,
                payload: action.payload as string,
            });
        });

        // fetchEquipment
        builder.addCase(fetchEquipment.pending, (state) => {
            createApiReducer<EquipmentModel>().pending(state.currentEquipment);
        });
        builder.addCase(fetchEquipment.fulfilled, (state, action) => {
            createApiReducer<EquipmentModel>().fulfilled(state.currentEquipment, action);
        });
        builder.addCase(fetchEquipment.rejected, (state, action) => {
            createApiReducer<EquipmentModel>().rejected(state.currentEquipment, {
                ...action,
                payload: action.payload as string,
            });
        });

        // createEquipment
        builder.addCase(createEquipment.pending, (state) => {
            state.equipmentsList.loading = true;
            state.equipmentsList.error = null;
        });
        builder.addCase(createEquipment.fulfilled, (state) => {
            state.equipmentsList.loading = false;
        });
        builder.addCase(createEquipment.rejected, (state, action) => {
            state.equipmentsList.loading = false;
            state.equipmentsList.error = action.payload as string;
        });

        // updateEquipment
        builder.addCase(updateEquipment.pending, (state) => {
            state.currentEquipment.loading = true;
            state.currentEquipment.error = null;
        });
        builder.addCase(updateEquipment.fulfilled, (state) => {
            state.currentEquipment.loading = false;
        });
        builder.addCase(updateEquipment.rejected, (state, action) => {
            state.currentEquipment.loading = false;
            state.currentEquipment.error = action.payload as string;
        });
    },
});

export const { setEquipmentsFilters, resetEquipmentsFilters, resetCurrentEquipment } = equipmentsSlice.actions;
export default equipmentsSlice.reducer;