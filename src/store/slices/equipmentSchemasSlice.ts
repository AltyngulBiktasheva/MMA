import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import { axiosApiClient } from '../../api/api';
import {
    GetEquipmentSchemasModel,
    EquipmentSchemaModel,
    CreateEquipmentSchemaModel,
    JsonPatchDocumentOfPatchEquipmentSchemaModel,
    EquipmentSchemasFilterModel,
} from '../../types/apiTypes';
import { initialApiListState, createApiListReducer, initialApiState, createApiReducer } from '../apiSlice';
import { Nullable } from '../../types/types';

// Thunks
export const fetchEquipmentSchemas = createAsyncThunk(
    'equipmentSchemas/fetchEquipmentSchemas',
    async (params: GetEquipmentSchemasModel, { rejectWithValue }) => {
        try {
            const response = await axiosApiClient.getEquipmentSchemas(params);
            return {
                data: response.equipmentSchemas,
                page: params.page as number,
                pageSize: params.pageSize as number,
                totalCount: parseInt(response.count as string, 10),
            };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchEquipmentSchema = createAsyncThunk(
    'equipmentSchemas/fetchEquipmentSchema',
    async (equipmentSchemaId: number, { rejectWithValue }) => {
        try {
            return await axiosApiClient.getEquipmentSchema(equipmentSchemaId);
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const createEquipmentSchema = createAsyncThunk(
    'equipmentSchemas/createEquipmentSchema',
    async (equipmentSchemaData: CreateEquipmentSchemaModel, { rejectWithValue }) => {
        try {
            await axiosApiClient.createEquipmentSchema(equipmentSchemaData);
            return equipmentSchemaData;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const updateEquipmentSchema = createAsyncThunk(
    'equipmentSchemas/updateEquipmentSchema',
    async ({ equipmentSchemaId, patchDocument }: {
        equipmentSchemaId: number;
        patchDocument: JsonPatchDocumentOfPatchEquipmentSchemaModel;
    }, { rejectWithValue }) => {
        try {
            await axiosApiClient.updateEquipmentSchema(equipmentSchemaId, patchDocument);
            return { equipmentSchemaId, patchDocument };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const exportEquipmentSchemas = createAsyncThunk(
    'equipmentSchemas/exportEquipmentSchemas',
    async (_, { rejectWithValue }) => {
        try {
            return await axiosApiClient.exportEquipmentSchemas();
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

interface EquipmentSchemasState {
    equipmentSchemasList: ReturnType<typeof initialApiListState<EquipmentSchemaModel>>;
    currentEquipmentSchema: ReturnType<typeof initialApiState<EquipmentSchemaModel>>;
    filters: Nullable<EquipmentSchemasFilterModel>;
}

const initialState: EquipmentSchemasState = {
    equipmentSchemasList: initialApiListState<EquipmentSchemaModel>(),
    currentEquipmentSchema: initialApiState<EquipmentSchemaModel>(),
    filters: null,
};

const equipmentSchemasSlice = createSlice({
    name: 'equipmentSchemas',
    initialState,
    reducers: {
        setEquipmentSchemasFilters: (state, action: PayloadAction<Nullable<EquipmentSchemasFilterModel>>) => {
            state.filters = action.payload;
        },
        resetEquipmentSchemasFilters: (state) => {
            state.filters = null;
        },
        resetCurrentEquipmentSchema: (state) => {
            state.currentEquipmentSchema = initialApiState<EquipmentSchemaModel>();
        },
    },
    extraReducers: (builder) => {
        // fetchEquipmentSchemas
        builder.addCase(fetchEquipmentSchemas.pending, (state) => {
            createApiListReducer<EquipmentSchemaModel>().pending(state.equipmentSchemasList);
        });
        builder.addCase(fetchEquipmentSchemas.fulfilled, (state, action) => {
            createApiListReducer<EquipmentSchemaModel>().fulfilled(state.equipmentSchemasList, action);
        });
        builder.addCase(fetchEquipmentSchemas.rejected, (state, action) => {
            createApiListReducer<EquipmentSchemaModel>().rejected(state.equipmentSchemasList, {
                ...action,
                payload: action.payload as string,
            });
        });

        // fetchEquipmentSchema
        builder.addCase(fetchEquipmentSchema.pending, (state) => {
            createApiReducer<EquipmentSchemaModel>().pending(state.currentEquipmentSchema);
        });
        builder.addCase(fetchEquipmentSchema.fulfilled, (state, action) => {
            createApiReducer<EquipmentSchemaModel>().fulfilled(state.currentEquipmentSchema, action);
        });
        builder.addCase(fetchEquipmentSchema.rejected, (state, action) => {
            createApiReducer<EquipmentSchemaModel>().rejected(state.currentEquipmentSchema, {
                ...action,
                payload: action.payload as string,
            });
        });

        // createEquipmentSchema
        builder.addCase(createEquipmentSchema.pending, (state) => {
            state.equipmentSchemasList.loading = true;
            state.equipmentSchemasList.error = null;
        });
        builder.addCase(createEquipmentSchema.fulfilled, (state) => {
            state.equipmentSchemasList.loading = false;
        });
        builder.addCase(createEquipmentSchema.rejected, (state, action) => {
            state.equipmentSchemasList.loading = false;
            state.equipmentSchemasList.error = action.payload as string;
        });

        // updateEquipmentSchema
        builder.addCase(updateEquipmentSchema.pending, (state) => {
            state.currentEquipmentSchema.loading = true;
            state.currentEquipmentSchema.error = null;
        });
        builder.addCase(updateEquipmentSchema.fulfilled, (state) => {
            state.currentEquipmentSchema.loading = false;
        });
        builder.addCase(updateEquipmentSchema.rejected, (state, action) => {
            state.currentEquipmentSchema.loading = false;
            state.currentEquipmentSchema.error = action.payload as string;
        });
    },
});

export const { setEquipmentSchemasFilters, resetEquipmentSchemasFilters, resetCurrentEquipmentSchema } = equipmentSchemasSlice.actions;
export default equipmentSchemasSlice.reducer;