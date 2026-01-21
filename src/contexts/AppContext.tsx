import React, { createContext, useContext, ReactNode, useCallback } from 'react';
import {
    useRooms,
    useEquipmentTypes,
    useEquipmentSchemas,
    useEquipments,
    useInstituteCoordinators,
    useOperatorDepartments,
    useBookingRequests,
    useAppDispatch,
    useAppSelector
} from '../store/hooks';
import { RootState } from '../store/rootReducer';

// Типы для контекста
interface AppContextType {
    // Состояние из Redux
    state: RootState;

    // Rooms
    rooms: ReturnType<typeof useRooms>;

    // Equipment Types
    equipmentTypes: ReturnType<typeof useEquipmentTypes>;

    // Equipment Schemas
    equipmentSchemas: ReturnType<typeof useEquipmentSchemas>;

    // Equipments
    equipments: ReturnType<typeof useEquipments>;

    // Institute Coordinators
    instituteCoordinators: ReturnType<typeof useInstituteCoordinators>;

    // Operator Departments
    operatorDepartments: ReturnType<typeof useOperatorDepartments>;

    // Booking Requests
    bookingRequests: ReturnType<typeof useBookingRequests>;

    // Общие функции
    dispatch: ReturnType<typeof useAppDispatch>;

    // Утилиты
    isLoading: boolean;
    hasError: boolean;
    getErrorMessage: () => string | null;
    clearAllFilters: () => void;
    resetAllData: () => void;
}

// Создаем контекст
const AppContext = createContext<AppContextType | undefined>(undefined);

// Провайдер контекста
interface AppProviderProps {
    children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
    // Используем все хуки из Redux
    const rooms = useRooms();
    const equipmentTypes = useEquipmentTypes();
    const equipmentSchemas = useEquipmentSchemas();
    const equipments = useEquipments();
    const instituteCoordinators = useInstituteCoordinators();
    const operatorDepartments = useOperatorDepartments();
    const bookingRequests = useBookingRequests();

    const dispatch = useAppDispatch();
    const state = useAppSelector((state) => state);

    // Проверяем, есть ли загрузки в любом из модулей
    const isLoading =
        rooms.roomsList.loading ||
        equipmentTypes.equipmentTypesList.loading ||
        equipmentSchemas.equipmentSchemasList.loading ||
        equipments.equipmentsList.loading ||
        instituteCoordinators.instituteCoordinatorsList.loading ||
        operatorDepartments.operatorDepartmentsList.loading ||
        bookingRequests.bookingRequestsList.loading ||
        bookingRequests.availableRooms.loading;

    // Проверяем, есть ли ошибки в любом из модулей
    const hasError =
        Boolean(
            rooms.roomsList.error ||
                equipmentTypes.equipmentTypesList.error ||
                equipmentSchemas.equipmentSchemasList.error ||
                equipments.equipmentsList.error ||
                instituteCoordinators.instituteCoordinatorsList.error ||
                operatorDepartments.operatorDepartmentsList.error ||
                bookingRequests.bookingRequestsList.error ||
                bookingRequests.availableRooms.error
        );

    // Получаем сообщение об ошибке
    const getErrorMessage = useCallback((): string | null => {
        const errors = [
            rooms.roomsList.error,
            equipmentTypes.equipmentTypesList.error,
            equipmentSchemas.equipmentSchemasList.error,
            equipments.equipmentsList.error,
            instituteCoordinators.instituteCoordinatorsList.error,
            operatorDepartments.operatorDepartmentsList.error,
            bookingRequests.bookingRequestsList.error,
            bookingRequests.availableRooms.error
        ].filter(Boolean);

        return errors.length > 0 ? errors[0] as string : null;
    }, [
        rooms.roomsList.error,
        equipmentTypes.equipmentTypesList.error,
        equipmentSchemas.equipmentSchemasList.error,
        equipments.equipmentsList.error,
        instituteCoordinators.instituteCoordinatorsList.error,
        operatorDepartments.operatorDepartmentsList.error,
        bookingRequests.bookingRequestsList.error,
        bookingRequests.availableRooms.error
    ]);

    // Сброс всех фильтров
    const clearAllFilters = useCallback(() => {
        rooms.resetFilters();
        equipmentTypes.resetFilters();
        equipmentSchemas.resetFilters();
        equipments.resetFilters();
        instituteCoordinators.resetFilters();
        operatorDepartments.resetFilters();
        bookingRequests.resetFilters();
    }, [rooms, equipmentTypes, equipmentSchemas, equipments, instituteCoordinators, operatorDepartments, bookingRequests]);

    // Сброс всех данных (например, при выходе из системы)
    const resetAllData = useCallback(() => {
        // Здесь можно добавить логику сброса, если нужно
        clearAllFilters();
    }, [clearAllFilters]);

    // Значение контекста
    const contextValue: AppContextType = {
        state,
        rooms,
        equipmentTypes,
        equipmentSchemas,
        equipments,
        instituteCoordinators,
        operatorDepartments,
        bookingRequests,
        dispatch,
        isLoading,
        hasError,
        getErrorMessage,
        clearAllFilters,
        resetAllData,
    };

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
};

// Хук для использования контекста
export const useAppContext = (): AppContextType => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};

// Упрощенные хуки для отдельных модулей (опционально)
export const useAppRooms = () => {
    const { rooms } = useAppContext();
    return rooms;
};

export const useAppEquipmentTypes = () => {
    const { equipmentTypes } = useAppContext();
    return equipmentTypes;
};

export const useAppEquipmentSchemas = () => {
    const { equipmentSchemas } = useAppContext();
    return equipmentSchemas;
};

export const useAppEquipments = () => {
    const { equipments } = useAppContext();
    return equipments;
};

export const useAppInstituteCoordinators = () => {
    const { instituteCoordinators } = useAppContext();
    return instituteCoordinators;
};

export const useAppOperatorDepartments = () => {
    const { operatorDepartments } = useAppContext();
    return operatorDepartments;
};

export const useAppBookingRequests = () => {
    const { bookingRequests } = useAppContext();
    return bookingRequests;
};