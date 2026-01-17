import {FilterForm} from "../../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";
import {FC, useEffect, useState} from "react";
import {Button, Select, Multiselect, InputNumber, Calendar, InputText} from "urfu-ui-kit-react";
import {Nullable, SelectValue} from "../../../types/types.ts";
import {RoomsFilterModel} from "../../../types/apiTypes.ts";
import {hasConditioning, roomLayout, roomNetType, roomStatus, roomType} from "../../../constants/enums.ts";
import {mapFiltersToRoomsFilterModel} from "../../../mappers/audienceRegistryMapper.ts";
import {useOperatorDepartments} from "../../../hooks/hooks.ts";
import {mapToSelectValue} from "../../EquipmentRegistry/EquipmentRegistryFilterForm/utils.ts";

export type FilterType = {
    name: Nullable<string>;
    description: Nullable<string>;
    roomTypes: Nullable<SelectValue[]>;
    roomLayout: Nullable<SelectValue[]>;
    seats: Nullable<number>;
    computerSeats: Nullable<number>;
    netTypes: Nullable<SelectValue[]>;
    conditioning: Nullable<SelectValue>;
    operatorDepartments: Nullable<number[]>;
    operator: Nullable<string>;
    owner: Nullable<string>;
    roomStatuses: Nullable<SelectValue[]>;
    // Дата в формате YYYY-MM-DDT
    fixDeadline: Nullable<string>;
}

type FilterFormKey = keyof FilterType;

const defaultFilterForm: FilterType = {
    name: null,
    description: null,
    roomTypes: null,
    roomLayout: null,
    seats: null,
    computerSeats: null,
    netTypes: null,
    conditioning: null,
    operatorDepartments: null,
    operator: null,
    owner: null,
    roomStatuses: null,
    fixDeadline: null,
}

interface AudienceRegistryFilterFormProps {
    setFilters: (filters: Nullable<RoomsFilterModel>) => void;
    onClear: () => void;
}

export const AudienceRegistryFilterForm: FC<AudienceRegistryFilterFormProps> = ({setFilters, onClear}) => {
    const [selectedFilters, setSelectedFilters] = useState<FilterType>(defaultFilterForm);

    const [operatorDepartments, setOperatorDepartments] = useState<SelectValue[]>([]);
    // const [owner, setOwner] = useState<SelectValue[]>([]);

    const {getOperatorDepartments} = useOperatorDepartments();

    useEffect(() => {
        const fetchOperatorDepartments = async () => {
            const operatorDepartments = await getOperatorDepartments({
                page: 1,
                pageSize: 20,
                afterOperatorDepartmentId: -1,
                filter: null,
            });

            if (+operatorDepartments.count > 0) {
                const preparedOperatorDepartments = mapToSelectValue(operatorDepartments.operatorDepartments);
                setOperatorDepartments(preparedOperatorDepartments);
            }
        };

        fetchOperatorDepartments();
    }, [getOperatorDepartments]);

    const handleFiltersChange = (key: FilterFormKey, value: Nullable<string | number | SelectValue | SelectValue[]>) => {
        setSelectedFilters((prevState) => ({...prevState, [key]: value}));
    }

    const handleFiltersSave = () => {
        console.log(selectedFilters)
        const preparedFilters = mapFiltersToRoomsFilterModel(selectedFilters);
        console.log(preparedFilters);
        setFilters(preparedFilters);
    };

    const handleFiltersClear = () => {
        setSelectedFilters(defaultFilterForm);
        onClear();
    }

    const getPlaceholder = (key: FilterFormKey) => {
        switch (key) {
            case 'name': {
                return 'Название аудитории'
            }
            case 'description': {
                return 'Описание аудитории'
            }
            case 'roomTypes': {
                return 'Тип аудитории'
            }
            case 'roomLayout': {
                return 'Планировка аудитории'
            }
            case 'netTypes': {
                return 'Сеть'
            }
            case 'conditioning': {
                return 'Кондиционер'
            }
            case "owner": {
                return 'Владелец'
            }
            case 'seats': {
                return 'Вместимость'
            }
            case 'computerSeats': {
                return 'Вместимость с ПК'
            }
            case 'roomStatuses': {
                return 'Степень готовности'
            }
            case 'operatorDepartments': {
                return 'Операторские'
            }
            case 'operator': {
                return 'Операторы'
            }
            case 'fixDeadline': {
                return 'Крайний срок готовности'
            }
            default: {
                return 'Выберите значение'
            }
        }
    }

    return (
        <FilterForm>
            <FilterFormGroup ignoreJustifyContent>
                <InputText
                    value={selectedFilters?.name || ''}
                    placeholder={getPlaceholder('name')}
                    className={'filterInputs'}
                    onChange={(e: any) => handleFiltersChange('name', e.target.value)}
                />
                <InputText
                    value={selectedFilters?.description || ''}
                    placeholder={getPlaceholder('description')}
                    className={'filterInputs'}
                    onChange={(e: any) => handleFiltersChange('description', e.target.value)}
                />
                <Multiselect
                    values={selectedFilters?.roomTypes || []}
                    options={roomType}
                    placeholder={getPlaceholder('roomTypes')}
                    className={'filterInputs'}
                    setValues={(e: SelectValue) => handleFiltersChange('roomTypes', e)}/>
                <Multiselect
                    values={selectedFilters?.roomLayout || []}
                    options={roomLayout}
                    placeholder={getPlaceholder('roomLayout')}
                    className={'filterInputs'}
                    setValues={(e: SelectValue) => handleFiltersChange('roomLayout', e)}/>
                <Multiselect
                    values={selectedFilters?.netTypes || []}
                    options={roomNetType}
                    placeholder={getPlaceholder("netTypes")}
                    className={'filterInputs'}
                    setValues={(e: SelectValue) => handleFiltersChange('netTypes', e)}/>
                <Select
                    value={selectedFilters?.conditioning || null}
                    options={hasConditioning}
                    placeholder={getPlaceholder('conditioning')}
                    className={'filterInputs'}
                    onChange={(e: SelectValue) => handleFiltersChange('conditioning', e)}/>
                <Select
                    value={selectedFilters?.owner || null}
                    options={[]}
                    placeholder={getPlaceholder('owner')}
                    className={'filterInputs'}
                    onChange={(e: SelectValue) => handleFiltersChange('owner', e)}/>
                <InputNumber
                    id={'1'}
                    value={selectedFilters?.seats || null}
                    placeholder={getPlaceholder('seats')}
                    className={'filterInputs'}
                    onChange={(e: any) => handleFiltersChange('seats', e.target.value)}/>
                <InputNumber
                    id={'2'}
                    value={selectedFilters?.computerSeats || null}
                    placeholder={getPlaceholder('computerSeats')}
                    className={'filterInputs'}
                    onChange={(e: any) => handleFiltersChange('computerSeats', e.target.value)}/>
                <Multiselect
                    values={selectedFilters?.roomStatuses || []}
                    options={roomStatus}
                    placeholder={getPlaceholder('roomStatuses')}
                    className={'filterInputs'}
                    setValues={(e: SelectValue) => handleFiltersChange('roomStatuses', e)}/>
                <Multiselect
                    values={selectedFilters?.operatorDepartments || []}
                    options={operatorDepartments}
                    placeholder={getPlaceholder('operatorDepartments')}
                    isSearchable
                    className={'filterInputs'}
                    setValues={(e: SelectValue) => handleFiltersChange('operatorDepartments', e)}/>
                <InputText
                    value={selectedFilters?.operator || ''}
                    placeholder={getPlaceholder('operator')}
                    className={'filterInputs'}
                    onChange={(e: any) => handleFiltersChange('operator', e.target.value)}
                />
                <Calendar
                    selected={selectedFilters.fixDeadline || null}
                    placeholder={getPlaceholder('fixDeadline')}
                    className={'filterInputs'}
                    onChange={(e: string) => {console.log(e);handleFiltersChange('fixDeadline', e)}}
                    styleInputContainer={{zIndex: '2'}}
                    minWidth={'calc((100% - 16px * 2) / 3)'}/>
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'} ignoreJustifyContent>
                <Button size={'small'} variant="outline" onClick={handleFiltersSave}>Сохранить</Button>
                <Button size={'small'} variant="danger-outline" onClick={handleFiltersClear}>Сбросить</Button>
            </FilterFormGroup>
        </FilterForm>
    )
};
