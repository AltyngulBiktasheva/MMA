import {FC, useState} from "react";
import {Search, } from "urfu-ui-kit-react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {CurrentPage} from "../../../types/types";
import {EquipmentTypeTable} from "./EquipmentTypeTable";

interface EquipmentTypeTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentTypeTablePage: FC<EquipmentTypeTablePageProps> = ({setCurrentPage}) => {
    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);

    const totalCount = 59;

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
            <EquipmentTypeTable/>
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={totalCount}
            />
        </div>
    )
}