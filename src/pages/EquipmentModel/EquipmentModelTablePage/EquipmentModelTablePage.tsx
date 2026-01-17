import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {CurrentPage, Nullable} from "../../../types/types";
import {EquipmentModelTable} from "./EquipmentModelTable";
import {
    EquipmentModelFilterForm
} from "../../../pageComponents/EquipmentModel/EquipmentModelFilterForm/EquipmentModelFilterForm.tsx";
import {useEquipmentSchemas} from '../../../hooks/hooks.ts';
import {
    EquipmentSchemasFilterModel,
    EquipmentSchemasResponseModel,
} from '../../../types/apiTypes.ts';

interface EquipmentModelTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentModelTablePage: FC<EquipmentModelTablePageProps> = ({setCurrentPage}) => {
    const [isFilterShown, setIsFilterShown] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [afterEquipmentSchemaId, setAfterEquipmentSchemaId] = useState<number | string>(0);
    const [currentFilter, setCurrentFilter] = useState<Nullable<EquipmentSchemasFilterModel>>(null);
    const [equipmentSchemas, setEquipmentSchemas] = useState<Nullable<EquipmentSchemasResponseModel>>(null);

    const [pageCount, setPageCount] = useState(1);

    const handleFilterShow = () => {
        setIsFilterShown((prevState) => !prevState);
    }

    const handleAddEquipment = () => {
        setCurrentPage('createFormPage');
    }

    const {
        getEquipmentSchemas,
    } = useEquipmentSchemas();

    useEffect(() => {
        const fetchEquipmentSchemas = async () => {
            const equipmentSchemas = await getEquipmentSchemas({
                page: currentPage,
                pageSize: currentBatchSize,
                afterEquipmentSchemaId: afterEquipmentSchemaId,
                filter: currentFilter,
            });

            if (+equipmentSchemas.count > 0) {
                setPageCount(Math.ceil(+equipmentSchemas.count / currentBatchSize));
                setEquipmentSchemas(equipmentSchemas);
                setAfterEquipmentSchemaId(equipmentSchemas.equipmentSchemas.reduce((prev, current) => {
                    return (prev && prev.id > current.id) ? prev : current
                }).id)
            }
        };

        fetchEquipmentSchemas();

        return () => {};
    }, [currentPage, currentBatchSize, afterEquipmentSchemaId, currentFilter, getEquipmentSchemas]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddEquipment}
                onExportClick={() => {}}
                onFilterClick={handleFilterShow}
                isShowFilterForm={isFilterShown}
                filterForm={<EquipmentModelFilterForm setFilters={setCurrentFilter}/>}
            />
            <EquipmentModelTable equipmentSchemas={equipmentSchemas}/>
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={pageCount}
            />
        </div>
    )
}