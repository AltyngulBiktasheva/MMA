import {FilterForm} from "../../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";
import {FC, useEffect, useState} from "react";
import {Button, InputText, Multiselect, Calendar} from "urfu-ui-kit-react";
import {Nullable, SelectValue} from "../../../types/types.ts";
import {BookingRequestsFilterModel} from "../../../types/apiTypes.ts";
import {bookingScheduleStatus, bookingStatus} from "../../../constants/enums.ts";
import {mapFiltersToBookingRequestsFilterModel} from "../../../mappers/bookingRegistryMapper.ts";
import {useRooms} from "../../../hooks/hooks.ts";
import {mapToSelectValue} from "../../EquipmentRegistry/EquipmentRegistryFilterForm/utils.ts";

export type FilterFormType = {
    eventName: Nullable<string>;
    rooms: Nullable<SelectValue[]>;
    status: Nullable<SelectValue[]>;
    bookingScheduleStatus: Nullable<SelectValue[]>;
    createdAt: Nullable<string>;
}

type FilterFormKey = keyof FilterFormType;

const defaultFilters: FilterFormType = {
    eventName: null,
    rooms: null,
    status: null,
    bookingScheduleStatus: null,
    createdAt: null,
};

interface BookingRequestsFilterFormProps {
    setFilters: (filters: Nullable<BookingRequestsFilterModel>) => void;
}

export const BookingRequestsFilterForm: FC<BookingRequestsFilterFormProps> = ({setFilters}) => {
    const [selectedFilters, setSelectedFilters] = useState<FilterFormType>(defaultFilters);
    const [rooms, setRooms] = useState<SelectValue[]>([]);

    const {getRooms} = useRooms();

    useEffect(() => {
        const fetchRooms = async () => {
            const allRooms = await getRooms({
                page: 1,
                pageSize: 20,
                filter: null,
                afterId: -1,
            });

            const preparedRooms = mapToSelectValue(allRooms.rooms);

            if (preparedRooms.length > 0) setRooms(preparedRooms);
        };

        fetchRooms();
    }, [getRooms]);

    const handleFilterValueChange = (newValue: Nullable<SelectValue | SelectValue[] | string>, key: FilterFormKey) => {
        setSelectedFilters((prevState) => ({...prevState, [key]: newValue}));
    }

    const getPlaceholder = (key: FilterFormKey) => {
        switch (key) {
            case 'eventName': {
                return 'Наименование мероприятия'
            }
            case "rooms": {
                return 'Аудитория'
            }
            case "status": {
                return 'Статус'
            }
            case "bookingScheduleStatus": {
                return 'Статус в расписании'
            }
            case "createdAt": {
                return 'Дата создания'
            }
            default: {
                return 'Выберите значение'
            }
        }
    }

    const handleResetFilters = () => {
        setSelectedFilters(defaultFilters);
        setFilters(null);
    }

    const handleSaveFilters = () => {
        console.log('Сохраненные фильтры:', selectedFilters);
        const preparedFilters = mapFiltersToBookingRequestsFilterModel(selectedFilters);
        console.log(preparedFilters);
        setFilters(preparedFilters);
    }

    return (
        <FilterForm>
            <FilterFormGroup ignoreJustifyContent>
                <InputText
                    value={selectedFilters.eventName || ''}
                    placeholder={getPlaceholder('eventName')}
                    className={'filterInputs'}
                    onChange={(e: any) => handleFilterValueChange(e.target.value, 'eventName')}
                />
                <Multiselect
                    values={selectedFilters.rooms || []}
                    options={rooms}
                    placeholder={getPlaceholder('rooms')}
                    className={'filterInputs'}
                    setValues={(e: SelectValue) => handleFilterValueChange(e, "rooms")}
                />
                <Multiselect
                    values={selectedFilters.status || []}
                    options={bookingStatus}
                    placeholder={getPlaceholder('status')}
                    className={'filterInputs'}
                    setValues={(e: SelectValue) => handleFilterValueChange(e, "status")}
                />
                <Multiselect
                    values={selectedFilters.bookingScheduleStatus || []}
                    options={bookingScheduleStatus}
                    placeholder={getPlaceholder('bookingScheduleStatus')}
                    className={'filterInputs'}
                    setValues={(e: SelectValue) => handleFilterValueChange(e, "bookingScheduleStatus")}
                />
                <Calendar
                    selected={selectedFilters.createdAt || null}
                    placeholder={getPlaceholder('createdAt')}
                    className={'filterInputs'}
                    onChange={(e: string) => handleFilterValueChange(e, "createdAt")}
                    styleInputContainer={{zIndex: '2'}}
                    minWidth={'calc((100% - 16px * 2) / 3)'}
                />
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'} ignoreJustifyContent>
                <Button
                    size={'small'}
                    variant="outline"
                    onClick={handleSaveFilters}
                >
                    Сохранить
                </Button>
                <Button
                    size={'small'}
                    variant="danger-outline"
                    onClick={handleResetFilters}
                >
                    Сбросить
                </Button>
            </FilterFormGroup>
        </FilterForm>
    )
}