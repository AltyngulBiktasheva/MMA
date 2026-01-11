import {FC} from "react";
import {Search, } from "urfu-ui-kit-react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {CurrentPage} from "../../../types/types";
import {EquipmentTypeTable} from "./EquipmentTypeTable";

interface EquipmentTypeTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentTypeTablePage: FC<EquipmentTypeTablePageProps> = ({setCurrentPage}) => {
    const handleAddEquipmentType = () => {
        setCurrentPage('createFormPage');
    }

    const handleSearchValueChange = () => {

    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar onAddClick={handleAddEquipmentType} onExportClick={() => {}} display={'left'}>
                <Search onChange={handleSearchValueChange} placeholder={'Введите название типа'} className={'width300'}/>
            </ActionBar>
            <PaginationBar/>
            <EquipmentTypeTable/>
            <PaginationBar/>
        </div>
    )
}