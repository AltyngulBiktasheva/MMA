import {FilterForm} from "../../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";
import {FC, useState} from "react";
import {Button, Select, SearchSelect, Calendar} from "urfu-ui-kit-react";
import {Nullable, SelectValue} from "../../../types/types.ts";

// Опции для фильтра "Наименование мероприятия"
const eventNames = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'Конференция по веб-разработке'
    },
    {
        value: 2,
        label: 'Воркшоп по UI/UX дизайну'
    },
    {
        value: 3,
        label: 'Лекция по машинному обучению'
    },
    {
        value: 4,
        label: 'Хакатон по блокчейну'
    },
    {
        value: 5,
        label: 'Семинар по DevOps'
    }
];

// Опции для фильтра "Аудитории"
const audiences = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'Аудитория 101'
    },
    {
        value: 2,
        label: 'Аудитория 205'
    },
    {
        value: 3,
        label: 'Конференц-зал A'
    },
    {
        value: 4,
        label: 'Лаборатория 301'
    },
    {
        value: 5,
        label: 'Актовый зал'
    }
];

// Опции для фильтра "Статус"
const statuses = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'Запланировано'
    },
    {
        value: 2,
        label: 'В процессе'
    },
    {
        value: 3,
        label: 'Завершено'
    },
    {
        value: 4,
        label: 'Отменено'
    },
    {
        value: 5,
        label: 'Перенесено'
    }
];

// Опции для фильтра "Статус в расписании"
const scheduleStatuses = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'Подтверждено'
    },
    {
        value: 2,
        label: 'Ожидание'
    },
    {
        value: 3,
        label: 'Отклонено'
    },
    {
        value: 4,
        label: 'В обработке'
    },
    {
        value: 5,
        label: 'Требует уточнений'
    }
];

type FilterFormType = {
    eventName: Nullable<SelectValue>;
    audience: Nullable<SelectValue>;
    status: Nullable<SelectValue>;
    scheduleStatus: Nullable<SelectValue>;
    creationDate: Nullable<string>;
}

type FilterFormKey = keyof FilterFormType;

export const BookingRequestsFilterForm: FC = () => {
    const [selectedFilters, setSelectedFilters] = useState<FilterFormType>({
        eventName: null,
        audience: null,
        status: null,
        scheduleStatus: null,
        creationDate: null,
    });

    const handleFilterValueChange = (newValue: SelectValue | string, key: FilterFormKey) => {
        setSelectedFilters((prevState) => ({...prevState, [key]: newValue}));
    }

    const getPlaceholder = (key: FilterFormKey) => {
        if (selectedFilters[key] && key === 'creationDate') {
            return selectedFilters[key];
        }

        if (selectedFilters[key]) {
            const selectValue = selectedFilters[key] as SelectValue;
            return selectValue.label;
        }

        switch (key) {
            case 'eventName': {
                return 'Наименование мероприятия'
            }
            case "audience": {
                return 'Аудитория'
            }
            case "status": {
                return 'Статус'
            }
            case "scheduleStatus": {
                return 'Статус в расписании'
            }
            case "creationDate": {
                return 'Дата создания'
            }
            default: {
                return 'Выберите значение'
            }
        }
    }

    const handleResetFilters = () => {
        setSelectedFilters({
            eventName: null,
            audience: null,
            status: null,
            scheduleStatus: null,
            creationDate: null,
        });
    }

    const handleSaveFilters = () => {
        console.log('Сохраненные фильтры:', selectedFilters);
        // Здесь можно добавить логику сохранения фильтров
    }

    return (
        <FilterForm>
            <FilterFormGroup ignoreJustifyContent>
                {/* 1) SearchSelect для наименования мероприятия */}
                <SearchSelect
                    options={eventNames}
                    placeholder={getPlaceholder('eventName')}
                    className={'filterInputs'}
                    onChange={(e: SelectValue) => handleFilterValueChange(e, "eventName")}
                />

                {/* 2) Select для аудитории */}
                <Select
                    options={audiences}
                    placeholder={getPlaceholder('audience')}
                    className={'filterInputs'}
                    onChange={(e: SelectValue) => handleFilterValueChange(e, "audience")}
                />

                {/* 3) Select для статуса */}
                <Select
                    options={statuses}
                    placeholder={getPlaceholder('status')}
                    className={'filterInputs'}
                    onChange={(e: SelectValue) => handleFilterValueChange(e, "status")}
                />

                {/* 4) Select для статуса в расписании */}
                <Select
                    options={scheduleStatuses}
                    placeholder={getPlaceholder('scheduleStatus')}
                    className={'filterInputs'}
                    onChange={(e: SelectValue) => handleFilterValueChange(e, "scheduleStatus")}
                />

                {/* 5) Calendar для даты создания */}
                <Calendar
                    placeholder={getPlaceholder('creationDate')}
                    className={'filterInputs'}
                    onChange={(e: SelectValue) => handleFilterValueChange(e, "creationDate")}
                    styleInputContainer={{zIndex: '1000'}}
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