import {FC, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {Button} from "urfu-ui-kit-react"
import {Button as FilterButton} from '../../../components/ActionComponents/Button/Button';
import {SearchInput} from "../../../components/ActionComponents/SearchInput/SearchInput";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {
    EquipmentRegistryFilterForm
} from "../../../pageComponents/EquipmentRegistryFilterForm/EquipmentRegistryFilterForm";
import {EquipmentRegistryTable} from "./EquipmentRegistryTable";
import {CurrentPage} from "../../../types/types";

interface EquipmentRegistryTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentRegistryTablePage: FC<EquipmentRegistryTablePageProps> = ({setCurrentPage}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const onClick = () => {
        setIsFilterOpened(!isFilterOpened);
    }

    const handleAddEquipment = () => {
        setCurrentPage('createFormPage');
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar>
                <Button onClick={handleAddEquipment}>Добавить</Button>
                <Button>Экспортировать</Button>
                <SearchInput id={'action_bar0'} width={'calc(100% - (212px + 165px + 145px) - (16px * 3))'}/>
                <FilterButton content={'Показать фильтры'} type={'filter'} onClick={onClick}/>
                {isFilterOpened && <EquipmentRegistryFilterForm/>}
            </ActionBar>
            <PaginationBar/>
            <EquipmentRegistryTable/>
            <PaginationBar/>
        </div>
    )
}