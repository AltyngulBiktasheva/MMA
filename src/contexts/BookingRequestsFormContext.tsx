import React, {createContext, useContext, useState, useCallback, ReactNode, useEffect} from 'react';
import {
    BookingTimeModel,
    EventHostType,
    RoomEventCoordinatorType,
    ScientificRoomEventCoordinatorModel,
    StudentRoomEventCoordinatorModel,
    OtherRoomEventCoordinatorModel,
    CreateBookingRequestModel,
    FreeRoomInfo, RoomModel
} from '../types/apiTypes';
import { Nullable } from '../types/types';
import {useBookingRequests} from '../store/hooks';

// Типы для состояния формы
interface FirstStepData {
    fullName: Nullable<string>;
    phoneNumber: Nullable<string>;
    email: Nullable<string>;
    eventName: Nullable<string>;
    reason: Nullable<string>;
    participantsCount: Nullable<number>;
    techEmployeeRequired: boolean;
    eventHost: EventHostType;
}

interface SecondStepData {
    roomEventCoordinator: {
        $type: 'ScientificRoomEventCoordinatorModel' | 'StudentRoomEventCoordinatorModel' | 'OtherRoomEventCoordinatorModel' | null;
        coordinatorDepartmentId?: Nullable<string>;
        coordinatorId?: Nullable<string>;
    };
}

interface ThirdStepData {
    bookingSchedule: BookingTimeModel[];
}

interface BookingRequestFormContextType {
    // Данные по шагам
    firstStep: FirstStepData;
    secondStep: SecondStepData;
    thirdStep: ThirdStepData;

    // Обновление данных первого шага
    updateFirstStep: (updates: Partial<FirstStepData>) => void;

    // Обновление данных второго шага
    updateSecondStep: (updates: Partial<SecondStepData>) => void;

    // Обновление данных третьего шага
    updateThirdStep: (updates: Partial<ThirdStepData>) => void;

    // Добавление аудитории в расписание
    addRoomToSchedule: (room: BookingTimeModel, title: string) => void;

    // Удаление аудитории из расписания
    removeRoomFromSchedule: (roomId: number) => void;

    // Сброс всей формы
    resetForm: () => void;

    // Отправка формы
    submitForm: () => Promise<void>;

    onSaveClick: () => void;

    // Статус отправки
    isSubmitting: boolean;
    submitError: Nullable<string>;

    // Дополнительные данные
    availableRooms: FreeRoomInfo[];
    setAvailableRooms: (rooms: FreeRoomInfo[]) => void;

    setRooms: (rooms: RoomModel[]) => void;
}

// Начальное состояние
const initialFirstStep: FirstStepData = {
    fullName: null,
    phoneNumber: null,
    email: null,
    eventName: null,
    reason: null,
    participantsCount: null,
    techEmployeeRequired: false,
    eventHost: { id: '', name: '' }
};

const initialSecondStep: SecondStepData = {
    roomEventCoordinator: {
        $type: null,
        coordinatorDepartmentId: null,
        coordinatorId: null
    }
};

const initialThirdStep: ThirdStepData = {
    bookingSchedule: []
};

// Создаем контекст
const BookingRequestFormContext = createContext<BookingRequestFormContextType | undefined>(undefined);

// Провайдер контекста
interface BookingRequestFormProviderProps {
    children: ReactNode;
    onSuccess?: () => void;
}

export const BookingRequestFormProvider: React.FC<BookingRequestFormProviderProps> = ({
                                                                                          children,
                                                                                          onSuccess
                                                                                      }) => {
    const [firstStep, setFirstStep] = useState<FirstStepData>(initialFirstStep);
    const [secondStep, setSecondStep] = useState<SecondStepData>(initialSecondStep);
    const [thirdStep, setThirdStep] = useState<ThirdStepData>(initialThirdStep);
    const [availableRooms, setAvailableRooms] = useState<FreeRoomInfo[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<Nullable<string>>(null);
    const [rooms, setRooms] = useState<RoomModel[]>([]);

    useEffect(() => {
        console.log('ROOMS CHANGED: ', rooms);
    }, [rooms]);

    const {createBookingRequest} = useBookingRequests();

    // Обновление первого шага
    const updateFirstStep = useCallback((updates: Partial<FirstStepData>) => {
        setFirstStep(prev => ({
            ...prev,
            ...updates,
            // Обновляем eventHost.name если меняется eventHostFullName
            eventHost: updates.eventHost?.name
                ? { ...prev.eventHost, name: updates.eventHost.name }
                : prev.eventHost
        }));
    }, []);

    // Обновление второго шага
    const updateSecondStep = useCallback((updates: Partial<SecondStepData>) => {
        setSecondStep(prev => {
            const newState = { ...prev, ...updates };

            // Если меняется тип координатора, сбрасываем дополнительные поля если они не нужны
            if (updates.roomEventCoordinator?.$type && updates.roomEventCoordinator.$type !== 'ScientificRoomEventCoordinatorModel') {
                newState.roomEventCoordinator.coordinatorDepartmentId = null;
                newState.roomEventCoordinator.coordinatorId = null;
            }

            console.log('NEWSTATE: ', newState);

            return newState;
        });
    }, []);

    // Обновление третьего шага
    const updateThirdStep = useCallback((updates: Partial<ThirdStepData>) => {
        setThirdStep(prev => ({
            ...prev,
            ...updates
        }));
    }, []);

    // Добавление аудитории в расписание
    const addRoomToSchedule = useCallback((room: BookingTimeModel, title: string) => {
        const id = rooms.find((r) => r.scheduleAddress?.roomNumber === title)?.id;

        console.log('ROOMS: ', rooms);
        console.log('ROOM: ', room);
        console.log('TITLE: ', title);
        console.log('ID: ', id);

        if (!id) {
            alert('При добавлении аудитории возникла ошибка')
            return;
        }

        setThirdStep(prev => ({
            ...prev,
            bookingSchedule: [...prev.bookingSchedule, {...room, roomId: id}]
        }));
    }, [rooms]);

    // Удаление аудитории из расписания
    const removeRoomFromSchedule = useCallback((roomId: number) => {
        setThirdStep(prev => ({
            ...prev,
            bookingSchedule: prev.bookingSchedule.filter(room => room.roomId !== roomId)
        }));
    }, []);

    // Сброс всей формы
    const resetForm = useCallback(() => {
        setFirstStep(initialFirstStep);
        setSecondStep(initialSecondStep);
        setThirdStep(initialThirdStep);
        setAvailableRooms([]);
        setSubmitError(null);
    }, []);

    // Форматирование даты для API
    const formatDateForApi = (date: Date): string => {
        return date.toISOString().split('T')[0]; // YYYY-MM-DD
    };

    // Форматирование времени для API
    const formatTimeForApi = (time: string): string => {
        // time в формате "HH:mm"
        return `${time}:00`;
    };

    // Создание координатора в зависимости от типа
    const createRoomEventCoordinator = () => {
        const { $type, coordinatorDepartmentId, coordinatorId } = secondStep.roomEventCoordinator;

        switch ($type) {
            case 'ScientificRoomEventCoordinatorModel':
                if (!coordinatorDepartmentId || !coordinatorId) {
                    throw new Error('Для научных мероприятий необходимо указать институт и координатора');
                }
                return {
                    $type: 'ScientificRoomEventCoordinatorModel' as RoomEventCoordinatorType,
                    coordinatorDepartmentId,
                    coordinatorId
                } as ScientificRoomEventCoordinatorModel;

            case 'StudentRoomEventCoordinatorModel':
                return {
                    $type: 'StudentRoomEventCoordinatorModel' as RoomEventCoordinatorType
                } as StudentRoomEventCoordinatorModel;

            case 'OtherRoomEventCoordinatorModel':
                return {
                    $type: 'OtherRoomEventCoordinatorModel' as RoomEventCoordinatorType
                } as OtherRoomEventCoordinatorModel;

            default:
                throw new Error('Не выбран тип координатора мероприятия');
        }
    };

    // Валидация формы
    const validateForm = (): string | null => {
        // Валидация первого шага
        if (!firstStep.fullName?.trim()) return 'ФИО обязательно для заполнения';
        if (!firstStep.phoneNumber?.trim()) return 'Контактный телефон обязателен для заполнения';
        if (!firstStep.eventName?.trim()) return 'Наименование мероприятия обязательно для заполнения';
        if (!firstStep.reason?.trim()) return 'Обоснование обязательно для заполнения';
        if (!firstStep.participantsCount || firstStep.participantsCount <= 0)
            return 'Количество участников должно быть больше 0';
        if (!firstStep.eventHost.name?.trim())
            return 'ФИО ведущего специалиста обязательно для заполнения';

        // Валидация второго шага
        if (!secondStep.roomEventCoordinator.$type)
            return 'Не выбран тип координатора мероприятия';

        // Валидация третьего шага
        if (thirdStep.bookingSchedule.length === 0)
            return 'Необходимо добавить хотя бы одну аудиторию';

        return null;
    };

    // Отправка формы
    const submitForm = useCallback(async () => {
        try {
            setIsSubmitting(true);
            setSubmitError(null);

            // Валидация
            const validationError = validateForm();
            if (validationError) {
                alert('Вы что-то не заполнили, вернитесь и заполните все обязательные поля');
                return;
            }

            // Создание объекта для отправки
            const bookingRequestData: CreateBookingRequestModel = {
                creator: {
                    fullName: firstStep.fullName!,
                    email: firstStep.email || '', // email не обязателен на бэке
                    phoneNumber: firstStep.phoneNumber!
                },
                reason: firstStep.reason!,
                participantsCount: firstStep.participantsCount!,
                techEmployeeRequired: firstStep.techEmployeeRequired,
                eventHost: {
                    id: '', // Пока оставляем пустым, если нет автокомплита
                    name: firstStep.eventHost.name!
                },
                roomEventCoordinator: createRoomEventCoordinator(),
                createdAt: new Date().toISOString(),
                eventName: firstStep.eventName!,
                roomIds: thirdStep.bookingSchedule.map(room => room.roomId),
                bookingSchedule: thirdStep.bookingSchedule.map(room => ({
                    ...room,
                    date: formatDateForApi(new Date(room.date)),
                    timeFrom: formatTimeForApi(room.timeFrom),
                    timeTo: formatTimeForApi(room.timeTo)
                })),
                status: 'New',
                moderatorComment: null,
                bookingScheduleStatus: null
            };

            // Отправка на сервер
            await createBookingRequest(bookingRequestData);

            // Сброс формы и вызов коллбека успеха
            resetForm();
            if (onSuccess) {
                onSuccess();
            }

        } catch (error: any) {
            setSubmitError(error.message || 'Произошла ошибка при создании заявки');
            throw error;
        } finally {
            setIsSubmitting(false);
        }
    }, [firstStep, secondStep, thirdStep, createBookingRequest, onSuccess, resetForm]);

    const onSaveClick = async () => {
        try {
            await submitForm();
        } catch (error) {
            console.error('Ошибка при сохранении:', error);
        }
    };

    // Значение контекста
    const contextValue: BookingRequestFormContextType = {
        firstStep,
        secondStep,
        thirdStep,
        updateFirstStep,
        updateSecondStep,
        updateThirdStep,
        addRoomToSchedule,
        removeRoomFromSchedule,
        resetForm,
        submitForm,
        onSaveClick,
        isSubmitting,
        submitError,
        availableRooms,
        setAvailableRooms,
        setRooms,
    };

    return (
        <BookingRequestFormContext.Provider value={contextValue}>
            {children}
        </BookingRequestFormContext.Provider>
    );
};

// Хук для использования контекста
export const useBookingRequestForm = (): BookingRequestFormContextType => {
    const context = useContext(BookingRequestFormContext);
    if (context === undefined) {
        throw new Error('useBookingRequestForm must be used within a BookingRequestFormProvider');
    }
    return context;
};