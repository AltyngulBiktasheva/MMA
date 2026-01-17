import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import { axiosApiClient } from '../../api/api';
import {
    GetOperatorDepartmentsModel,
    OperatorDepartmentModel,
    CreateOperatorDepartmentModel,
    JsonPatchDocumentOfPatchOperatorDepartmentModel,
    OperatorDepartmentsFilterModel,
    LkEmployeeDto,
} from '../../types/apiTypes';
import { initialApiListState, createApiListReducer, initialApiState, createApiReducer } from '../apiSlice';
import { Nullable } from '../../types/types';

// Thunks
export const fetchOperatorDepartments = createAsyncThunk(
    'operatorDepartments/fetchOperatorDepartments',
    async (params: GetOperatorDepartmentsModel, { rejectWithValue }) => {
        try {
            const response = await axiosApiClient.getOperatorDepartments(params);
            return {
                data: response.operatorDepartments,
                page: params.page as number,
                pageSize: params.pageSize as number,
                totalCount: parseInt(response.count as string, 10),
            };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchOperatorDepartment = createAsyncThunk(
    'operatorDepartments/fetchOperatorDepartment',
    async (id: number, { rejectWithValue }) => {
        try {
            return await axiosApiClient.getOperatorDepartment(id);
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const createOperatorDepartment = createAsyncThunk(
    'operatorDepartments/createOperatorDepartment',
    async (departmentData: CreateOperatorDepartmentModel, { rejectWithValue }) => {
        try {
            await axiosApiClient.createOperatorDepartment(departmentData);
            return departmentData;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const updateOperatorDepartment = createAsyncThunk(
    'operatorDepartments/updateOperatorDepartment',
    async ({ id, patchDocument }: {
        id: number;
        patchDocument: JsonPatchDocumentOfPatchOperatorDepartmentModel;
    }, { rejectWithValue }) => {
        try {
            await axiosApiClient.updateOperatorDepartment(id, patchDocument);
            return { id, patchDocument };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchOperatorsList = createAsyncThunk(
    'operatorDepartments/fetchOperatorsList',
    async (_, { rejectWithValue }) => {
        try {
            return await axiosApiClient.getOperatorsList();
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

interface OperatorDepartmentsState {
    operatorDepartmentsList: ReturnType<typeof initialApiListState<OperatorDepartmentModel>>;
    currentOperatorDepartment: ReturnType<typeof initialApiState<OperatorDepartmentModel>>;
    operatorsList: ReturnType<typeof initialApiState<LkEmployeeDto[]>>;
    filters: Nullable<OperatorDepartmentsFilterModel>;
}

const initialState: OperatorDepartmentsState = {
    operatorDepartmentsList: initialApiListState<OperatorDepartmentModel>(),
    currentOperatorDepartment: initialApiState<OperatorDepartmentModel>(),
    operatorsList: initialApiState<LkEmployeeDto[]>(),
    filters: null,
};

const operatorDepartmentsSlice = createSlice({
    name: 'operatorDepartments',
    initialState,
    reducers: {
        setOperatorDepartmentsFilters: (state, action: PayloadAction<Nullable<OperatorDepartmentsFilterModel>>) => {
            state.filters = action.payload;
        },
        resetOperatorDepartmentsFilters: (state) => {
            state.filters = null;
        },
        resetCurrentOperatorDepartment: (state) => {
            state.currentOperatorDepartment = initialApiState<OperatorDepartmentModel>();
        },
        resetOperatorsList: (state) => {
            state.operatorsList = initialApiState<LkEmployeeDto[]>();
        },
    },
    extraReducers: (builder) => {
        // fetchOperatorDepartments
        builder.addCase(fetchOperatorDepartments.pending, (state) => {
            createApiListReducer<OperatorDepartmentModel>().pending(state.operatorDepartmentsList);
        });
        builder.addCase(fetchOperatorDepartments.fulfilled, (state, action) => {
            createApiListReducer<OperatorDepartmentModel>().fulfilled(state.operatorDepartmentsList, action);
        });
        builder.addCase(fetchOperatorDepartments.rejected, (state, action) => {
            createApiListReducer<OperatorDepartmentModel>().rejected(state.operatorDepartmentsList, {
                ...action,
                payload: action.payload as string,
            });
        });

        // fetchOperatorDepartment
        builder.addCase(fetchOperatorDepartment.pending, (state) => {
            createApiReducer<OperatorDepartmentModel>().pending(state.currentOperatorDepartment);
        });
        builder.addCase(fetchOperatorDepartment.fulfilled, (state, action) => {
            createApiReducer<OperatorDepartmentModel>().fulfilled(state.currentOperatorDepartment, action);
        });
        builder.addCase(fetchOperatorDepartment.rejected, (state, action) => {
            createApiReducer<OperatorDepartmentModel>().rejected(state.currentOperatorDepartment, {
                ...action,
                payload: action.payload as string,
            });
        });

        // createOperatorDepartment
        builder.addCase(createOperatorDepartment.pending, (state) => {
            state.operatorDepartmentsList.loading = true;
            state.operatorDepartmentsList.error = null;
        });
        builder.addCase(createOperatorDepartment.fulfilled, (state) => {
            state.operatorDepartmentsList.loading = false;
        });
        builder.addCase(createOperatorDepartment.rejected, (state, action) => {
            state.operatorDepartmentsList.loading = false;
            state.operatorDepartmentsList.error = action.payload as string;
        });

        // fetchOperatorsList
        builder.addCase(fetchOperatorsList.pending, (state) => {
            createApiReducer<LkEmployeeDto[]>().pending(state.operatorsList);
        });
        builder.addCase(fetchOperatorsList.fulfilled, (state, action) => {
            createApiReducer<LkEmployeeDto[]>().fulfilled(state.operatorsList, action);
        });
        builder.addCase(fetchOperatorsList.rejected, (state, action) => {
            createApiReducer<LkEmployeeDto[]>().rejected(state.operatorsList, {
                ...action,
                payload: action.payload as string,
            });
        });
    },
});

export const {
    setOperatorDepartmentsFilters,
    resetOperatorDepartmentsFilters,
    resetCurrentOperatorDepartment,
    resetOperatorsList,
} = operatorDepartmentsSlice.actions;
export default operatorDepartmentsSlice.reducer;