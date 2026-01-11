import {FC} from "react";
import {Search, Button} from "urfu-ui-kit-react";
import {FilterForm} from "../../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";

export const EquipmentModelFilterForm: FC = () => {
    return (
        <FilterForm>
            <FilterFormGroup>
                <Search className={'filterInputs'} placeholder={'Наименование модели'}/>
                <Search className={'filterInputs'} placeholder={'Наименование типа'}/>
                <Search className={'filterInputs'} placeholder={'Параметры'}/>
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'} ignoreJustifyContent>
                <Button size={"small"} variant={"outline"}>Сохранить</Button>
                <Button size={"small"} variant={"danger-outline"}>Сбросить</Button>
            </FilterFormGroup>
        </FilterForm>
    )
}