import {FC, useState} from "react";
import {Button, Search} from "urfu-ui-kit-react";
import {FilterForm} from "../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";
import {Nullable} from "../../types/types.ts";
import {OperatorDepartmentsFilterModel} from '../../types/apiTypes.ts';

interface OperatorDepartmentTablePageFilterFormProps {
    onFilterFormSave: (filters: OperatorDepartmentsFilterModel) => void;
}

export const OperatorDepartmentTablePageFilterForm: FC<OperatorDepartmentTablePageFilterFormProps> = ({onFilterFormSave}) => {
    const [currentOperatorDepartment, setCurrentOperatorDepartment] = useState<Nullable<string>>(null);
    const [currentRoomName, setCurrentRoomName] = useState<Nullable<string>>(null);
    const [currentOperator, setCurrentOperator] = useState<Nullable<string>>(null);

    const handleFilterFormSave = () => {
        onFilterFormSave({
            name: currentOperatorDepartment === null ? null : { value: currentOperatorDepartment, sortDirection: 'None' },
            roomName: currentRoomName === null ? null :  { value: currentRoomName, sortDirection: 'None' },
            operator: currentOperator === null ? null : { value: currentOperator, sortDirection: 'None' },
        });
    }
    const handleFilterFormExit = () => {
        setCurrentOperatorDepartment(null);
        setCurrentRoomName(null);
        setCurrentOperator(null);
        document.querySelectorAll('.u-input').forEach((x) => x.value = '');
        handleFilterFormSave();
    }

    const handleOperatorDepartmentChange = (item: string) => {
        setCurrentOperatorDepartment(item);
    }
    const handleRoomNameChange = (item: string) => {
        setCurrentRoomName(item);
    }
    const handleOperatorChange = (item: string) => {
        setCurrentOperator(item);
    }

    return (
        <FilterForm>
            <FilterFormGroup>
                <Search className={'filterInputs'} placeholder={'Операторские'} value={currentOperatorDepartment} onChange={(e: any) => handleOperatorDepartmentChange(e.target.value)}/>
                <Search className={'filterInputs'} placeholder={'Аудитории'} value={currentRoomName} onChange={(e: any) => handleRoomNameChange(e.target.value)}/>
                <Search className={'filterInputs'} placeholder={'Операторы'} value={currentOperator} onChange={(e: any) => handleOperatorChange(e.target.value)}/>
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'} ignoreJustifyContent>
                <Button size={"small"} variant={"outline"} onClick={handleFilterFormSave}>Сохранить</Button>
                <Button size={"small"} variant={"danger-outline"} onClick={handleFilterFormExit}>Сбросить</Button>
            </FilterFormGroup>
        </FilterForm>
    )
}