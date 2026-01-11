import {FC, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {
    EquipmentRegistryFilterForm
} from "../../../pageComponents/EquipmentRegistry/EquipmentRegistryFilterForm/EquipmentRegistryFilterForm";
import {EquipmentRegistryTable} from "./EquipmentRegistryTable";
import {CurrentPage} from "../../../types/types";

interface EquipmentRegistryTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentRegistryTablePage: FC<EquipmentRegistryTablePageProps> = ({setCurrentPage}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const handleFilterClick = () => {
        setIsFilterOpened(!isFilterOpened);
    }

    const handleAddEquipment = () => {
        setCurrentPage('createFormPage');
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddEquipment}
                onExportClick={() => {}}
                onFilterClick={handleFilterClick}
                filterForm={<EquipmentRegistryFilterForm/>}
                isShowFilterForm={isFilterOpened}
            />
            <PaginationBar/>
            <EquipmentRegistryTable/>
            <PaginationBar/>
        </div>
    )
}