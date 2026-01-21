import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import { axiosApiClient } from '../../api/api';
import {
    GetInstituteCoordinatorsModel,
    InstituteCoordinatorModel,
    CreateInstituteCoordinatorModel,
    JsonPatchDocumentOfPatchInstituteCoordinatorModel,
    InstituteCoordinatorsFilterModel,
    LkEmployeeDto,
    InstituteDepartmentResponseModel, InstituteCoordinatorEmployeeModel,
} from '../../types/apiTypes';
import { initialApiListState, createApiListReducer, initialApiState, createApiReducer } from '../apiSlice';
import { Nullable } from '../../types/types';

// Thunks
export const fetchInstituteCoordinators = createAsyncThunk(
    'instituteCoordinators/fetchInstituteCoordinators',
    async (params: GetInstituteCoordinatorsModel, { rejectWithValue }) => {
        try {
            const response = await axiosApiClient.getInstituteCoordinators(params);
            return {
                data: response.instituteCoordinators,
                page: params.page as number,
                pageSize: params.pageSize as number,
                totalCount: response.totalCount,
            };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchInstituteCoordinator = createAsyncThunk(
    'instituteCoordinators/fetchInstituteCoordinator',
    async (instituteResponsibleId: number, { rejectWithValue }) => {
        try {
            return await axiosApiClient.getInstituteCoordinator(instituteResponsibleId);
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const createInstituteCoordinator = createAsyncThunk(
    'instituteCoordinators/createInstituteCoordinator',
    async (coordinatorData: CreateInstituteCoordinatorModel, { rejectWithValue }) => {
        try {
            await axiosApiClient.createInstituteCoordinator(coordinatorData);
            return coordinatorData;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const updateInstituteCoordinator = createAsyncThunk(
    'instituteCoordinators/updateInstituteCoordinator',
    async ({ instituteResponsibleId, patchDocument }: {
        instituteResponsibleId: number;
        patchDocument: JsonPatchDocumentOfPatchInstituteCoordinatorModel;
    }, { rejectWithValue }) => {
        try {
            await axiosApiClient.updateInstituteCoordinator(instituteResponsibleId, patchDocument);
            return { instituteResponsibleId, patchDocument };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchResponsibleList = createAsyncThunk(
    'instituteCoordinators/fetchResponsibleList',
    async (_, { rejectWithValue }) => {
        try {
            return await axiosApiClient.getCoordinatorsList();
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchDepartmentsList = createAsyncThunk(
    'instituteCoordinators/fetchDepartmentsList',
    async (_, { rejectWithValue }) => {
        try {
            return await axiosApiClient.getDepartmentsList();
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

interface InstituteCoordinatorsState {
    instituteCoordinatorsList: ReturnType<typeof initialApiListState<InstituteCoordinatorModel>>;
    currentInstituteCoordinator: ReturnType<typeof initialApiState<InstituteCoordinatorModel>>;
    responsibleList: ReturnType<typeof initialApiState<InstituteCoordinatorEmployeeModel[]>>;
    departmentsList: ReturnType<typeof initialApiState<InstituteDepartmentResponseModel[]>>;
    filters: Nullable<InstituteCoordinatorsFilterModel>;
}

const initialState: InstituteCoordinatorsState = {
    instituteCoordinatorsList: initialApiListState<InstituteCoordinatorModel>(),
    currentInstituteCoordinator: initialApiState<InstituteCoordinatorModel>(),
    responsibleList: initialApiState<InstituteCoordinatorEmployeeModel[]>(),
    departmentsList: initialApiState<InstituteDepartmentResponseModel[]>(),
    filters: null,
};

const instituteCoordinatorsSlice = createSlice({
    name: 'instituteCoordinators',
    initialState,
    reducers: {
        setInstituteCoordinatorsFilters: (state, action: PayloadAction<Nullable<InstituteCoordinatorsFilterModel>>) => {
            state.filters = action.payload;
        },
        resetInstituteCoordinatorsFilters: (state) => {
            state.filters = null;
        },
        resetCurrentInstituteCoordinator: (state) => {
            state.currentInstituteCoordinator = initialApiState<InstituteCoordinatorModel>();
        },
        resetResponsibleList: (state) => {
            state.responsibleList = initialApiState<LkEmployeeDto[]>();
        },
        resetDepartmentsList: (state) => {
            state.departmentsList = initialApiState<InstituteDepartmentResponseModel[]>();
        },
    },
    extraReducers: (builder) => {
        // fetchInstituteCoordinators
        builder.addCase(fetchInstituteCoordinators.pending, (state) => {
            createApiListReducer<InstituteCoordinatorModel>().pending(state.instituteCoordinatorsList);
        });
        builder.addCase(fetchInstituteCoordinators.fulfilled, (state, action) => {
            createApiListReducer<InstituteCoordinatorModel>().fulfilled(state.instituteCoordinatorsList, action);
        });
        builder.addCase(fetchInstituteCoordinators.rejected, (state, action) => {
            createApiListReducer<InstituteCoordinatorModel>().rejected(state.instituteCoordinatorsList, {
                ...action,
                payload: action.payload as string,
            });
        });

        // fetchInstituteCoordinator
        builder.addCase(fetchInstituteCoordinator.pending, (state) => {
            createApiReducer<InstituteCoordinatorModel>().pending(state.currentInstituteCoordinator);
        });
        builder.addCase(fetchInstituteCoordinator.fulfilled, (state, action) => {
            createApiReducer<InstituteCoordinatorModel>().fulfilled(state.currentInstituteCoordinator, action);
        });
        builder.addCase(fetchInstituteCoordinator.rejected, (state, action) => {
            createApiReducer<InstituteCoordinatorModel>().rejected(state.currentInstituteCoordinator, {
                ...action,
                payload: action.payload as string,
            });
        });

        // createInstituteCoordinator
        builder.addCase(createInstituteCoordinator.pending, (state) => {
            state.instituteCoordinatorsList.loading = true;
            state.instituteCoordinatorsList.error = null;
        });
        builder.addCase(createInstituteCoordinator.fulfilled, (state) => {
            state.instituteCoordinatorsList.loading = false;
        });
        builder.addCase(createInstituteCoordinator.rejected, (state, action) => {
            state.instituteCoordinatorsList.loading = false;
            state.instituteCoordinatorsList.error = action.payload as string;
        });

        // fetchResponsibleList
        builder.addCase(fetchResponsibleList.pending, (state) => {
            createApiReducer<InstituteCoordinatorEmployeeModel[]>().pending(state.responsibleList);
        });
        builder.addCase(fetchResponsibleList.fulfilled, (state, action) => {
            createApiReducer<InstituteCoordinatorEmployeeModel[]>().fulfilled(state.responsibleList, action);
        });
        builder.addCase(fetchResponsibleList.rejected, (state, action) => {
            createApiReducer<InstituteCoordinatorEmployeeModel[]>().rejected(state.responsibleList, {
                ...action,
                payload: action.payload as string,
            });
        });

        // fetchDepartmentsList
        builder.addCase(fetchDepartmentsList.pending, (state) => {
            createApiReducer<InstituteDepartmentResponseModel[]>().pending(state.departmentsList);
        });
        builder.addCase(fetchDepartmentsList.fulfilled, (state, action) => {
            createApiReducer<InstituteDepartmentResponseModel[]>().fulfilled(state.departmentsList, action);
        });
        builder.addCase(fetchDepartmentsList.rejected, (state, action) => {
            createApiReducer<InstituteDepartmentResponseModel[]>().rejected(state.departmentsList, {
                ...action,
                payload: action.payload as string,
            });
        });
    },
});

export const {
    setInstituteCoordinatorsFilters,
    resetInstituteCoordinatorsFilters,
    resetCurrentInstituteCoordinator,
    resetResponsibleList,
    resetDepartmentsList,
} = instituteCoordinatorsSlice.actions;
export default instituteCoordinatorsSlice.reducer;