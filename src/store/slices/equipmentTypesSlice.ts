import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import { axiosApiClient } from '../../api/api';
import {
    GetEquipmentTypesModel,
    EquipmentTypeModel,
    CreateEquipmentTypeModel,
    JsonPatchDocumentOfPatchEquipmentTypeModel,
    EquipmentTypesFilterModel,
} from '../../types/apiTypes';
import { initialApiListState, createApiListReducer, initialApiState, createApiReducer } from '../apiSlice';
import { Nullable } from '../../types/types';

// Thunks
export const fetchEquipmentTypes = createAsyncThunk(
    'equipmentTypes/fetchEquipmentTypes',
    async (params: GetEquipmentTypesModel, { rejectWithValue }) => {
        try {
            const response = await axiosApiClient.getEquipmentTypes(params);
            return {
                data: response.equipmentTypes,
                page: params.page as number,
                pageSize: params.pageSize as number,
                totalCount: parseInt(response.count as string, 10),
            };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchEquipmentType = createAsyncThunk(
    'equipmentTypes/fetchEquipmentType',
    async (equipmentTypeId: number, { rejectWithValue }) => {
        try {
            return await axiosApiClient.getEquipmentType(equipmentTypeId);
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const createEquipmentType = createAsyncThunk(
    'equipmentTypes/createEquipmentType',
    async (equipmentTypeData: CreateEquipmentTypeModel, { rejectWithValue }) => {
        try {
            await axiosApiClient.createEquipmentType(equipmentTypeData);
            return equipmentTypeData;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const updateEquipmentType = createAsyncThunk(
    'equipmentTypes/updateEquipmentType',
    async ({ equipmentTypeId, patchDocument }: {
        equipmentTypeId: number;
        patchDocument: JsonPatchDocumentOfPatchEquipmentTypeModel;
    }, { rejectWithValue }) => {
        try {
            await axiosApiClient.updateEquipmentType(equipmentTypeId, patchDocument);
            return { equipmentTypeId, patchDocument };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const exportEquipmentTypes = createAsyncThunk(
    'equipmentTypes/exportEquipmentTypes',
    async (_, { rejectWithValue }) => {
        try {
            return await axiosApiClient.exportEquipmentTypes();
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

interface EquipmentTypesState {
    equipmentTypesList: ReturnType<typeof initialApiListState<EquipmentTypeModel>>;
    currentEquipmentType: ReturnType<typeof initialApiState<EquipmentTypeModel>>;
    filters: Nullable<EquipmentTypesFilterModel>;
}

const initialState: EquipmentTypesState = {
    equipmentTypesList: initialApiListState<EquipmentTypeModel>(),
    currentEquipmentType: initialApiState<EquipmentTypeModel>(),
    filters: null,
};

const equipmentTypesSlice = createSlice({
    name: 'equipmentTypes',
    initialState,
    reducers: {
        setEquipmentTypesFilters: (state, action: PayloadAction<Nullable<EquipmentTypesFilterModel>>) => {
            state.filters = action.payload;
        },
        resetEquipmentTypesFilters: (state) => {
            state.filters = null;
        },
        resetCurrentEquipmentType: (state) => {
            state.currentEquipmentType = initialApiState<EquipmentTypeModel>();
        },
    },
    extraReducers: (builder) => {
        // fetchEquipmentTypes
        builder.addCase(fetchEquipmentTypes.pending, (state) => {
            createApiListReducer<EquipmentTypeModel>().pending(state.equipmentTypesList);
        });
        builder.addCase(fetchEquipmentTypes.fulfilled, (state, action) => {
            createApiListReducer<EquipmentTypeModel>().fulfilled(state.equipmentTypesList, action);
        });
        builder.addCase(fetchEquipmentTypes.rejected, (state, action) => {
            createApiListReducer<EquipmentTypeModel>().rejected(state.equipmentTypesList, {
                ...action,
                payload: action.payload as string,
            });
        });

        // fetchEquipmentType
        builder.addCase(fetchEquipmentType.pending, (state) => {
            createApiReducer<EquipmentTypeModel>().pending(state.currentEquipmentType);
        });
        builder.addCase(fetchEquipmentType.fulfilled, (state, action) => {
            createApiReducer<EquipmentTypeModel>().fulfilled(state.currentEquipmentType, action);
        });
        builder.addCase(fetchEquipmentType.rejected, (state, action) => {
            createApiReducer<EquipmentTypeModel>().rejected(state.currentEquipmentType, {
                ...action,
                payload: action.payload as string,
            });
        });

        // createEquipmentType
        builder.addCase(createEquipmentType.pending, (state) => {
            state.equipmentTypesList.loading = true;
            state.equipmentTypesList.error = null;
        });
        builder.addCase(createEquipmentType.fulfilled, (state) => {
            state.equipmentTypesList.loading = false;
        });
        builder.addCase(createEquipmentType.rejected, (state, action) => {
            state.equipmentTypesList.loading = false;
            state.equipmentTypesList.error = action.payload as string;
        });

        // updateEquipmentType
        builder.addCase(updateEquipmentType.pending, (state) => {
            state.currentEquipmentType.loading = true;
            state.currentEquipmentType.error = null;
        });
        builder.addCase(updateEquipmentType.fulfilled, (state) => {
            state.currentEquipmentType.loading = false;
        });
        builder.addCase(updateEquipmentType.rejected, (state, action) => {
            state.currentEquipmentType.loading = false;
            state.currentEquipmentType.error = action.payload as string;
        });
    },
});

export const { setEquipmentTypesFilters, resetEquipmentTypesFilters, resetCurrentEquipmentType } = equipmentTypesSlice.actions;
export default equipmentTypesSlice.reducer;