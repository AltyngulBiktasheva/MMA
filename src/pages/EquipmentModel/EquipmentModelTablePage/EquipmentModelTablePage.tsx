import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {CurrentPage} from "../../../types/types";
import {EquipmentModelTable} from "./EquipmentModelTable";
import {
    EquipmentModelFilterForm
} from "../../../pageComponents/EquipmentModel/EquipmentModelFilterForm/EquipmentModelFilterForm.tsx";
import {useEquipmentSchemas} from '../../../store/hooks.ts';

interface EquipmentModelTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentModelTablePage: FC<EquipmentModelTablePageProps> = ({setCurrentPage}) => {
    const [isFilterShown, setIsFilterShown] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);

    const handleFilterShow = () => {
        setIsFilterShown((prevState) => !prevState);
    }

    const handleAddEquipment = () => {
        setCurrentPage('createFormPage');
    }

    const {
        filters,
        setEquipmentSchemasFilters,
        equipmentSchemasList,
        fetchEquipmentSchemas,
    } = useEquipmentSchemas();

    useEffect(() => {
        fetchEquipmentSchemas({
            page: currentPage,
            pageSize: currentBatchSize,
            filter: filters,
        })
    }, [currentPage, currentBatchSize, filters]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddEquipment}
                onExportClick={() => {}}
                onFilterClick={handleFilterShow}
                isShowFilterForm={isFilterShown}
                filterForm={<EquipmentModelFilterForm setFilters={setEquipmentSchemasFilters}/>}
            />
            <EquipmentModelTable equipmentSchemas={equipmentSchemasList.data} setCurrentPage={setCurrentPage}/>
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={equipmentSchemasList.pagination.totalPages}
            />
        </div>
    )
}