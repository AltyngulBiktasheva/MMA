import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {EquipmentModelTable} from "./EquipmentModelTable";
import {
    EquipmentModelFilterForm
} from "../../../pageComponents/EquipmentModel/EquipmentModelFilterForm/EquipmentModelFilterForm.tsx";
import {useAppContext} from "../../../contexts/AppContext.tsx";

interface EquipmentModelTablePageProps {
    onCreateClick: () => void;
}

export const EquipmentModelTablePage: FC<EquipmentModelTablePageProps> = ({onCreateClick}) => {
    const [isFilterShown, setIsFilterShown] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);

    const handleFilterShow = () => {
        setIsFilterShown((prevState) => !prevState);
    }

    const {equipmentSchemas} = useAppContext();
    const {
        filters,
        setEquipmentSchemasFilters,
        equipmentSchemasList,
        fetchEquipmentSchemas,
        resetFilters
    } = equipmentSchemas;

    useEffect(() => {
        return () => {
            resetFilters();
        }
    }, []);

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
                onAddClick={onCreateClick}
                onExportClick={() => {}}
                onFilterClick={handleFilterShow}
                isShowFilterForm={isFilterShown}
                filterForm={<EquipmentModelFilterForm setFilters={setEquipmentSchemasFilters}/>}
            />
            <EquipmentModelTable equipmentSchemasList={equipmentSchemasList.data} />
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