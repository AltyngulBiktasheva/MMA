import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {CurrentPage} from "../../../types/types";
import {EquipmentModelTable} from "./EquipmentModelTable";
import {
    EquipmentModelFilterForm
} from "../../../pageComponents/EquipmentModel/EquipmentModelFilterForm/EquipmentModelFilterForm.tsx";
import {useEquipmentSchemas} from '../../../hooks/hooks.ts';
import {EquipmentSchemasResponseModel} from '../../../types/apiTypes.ts';

interface EquipmentModelTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentModelTablePage: FC<EquipmentModelTablePageProps> = ({setCurrentPage}) => {
    const [isFilterShown, setIsFilterShown] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [equipmentSchemas, setEquipmentSchemas] = useState<EquipmentSchemasResponseModel | null>(null);
    const [afterEquipmentSchemaId, setAfterEquipmentSchemaId] = useState<number | string>(0);

    const totalCount = 59;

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
                filter: null
            });

            setEquipmentSchemas(equipmentSchemas);
            setAfterEquipmentSchemaId(equipmentSchemas.equipmentSchemas.reduce((prev, current) => {
                return (prev && prev.id > current.id) ? prev : current
            }).id)
        };

        fetchEquipmentSchemas();

        return () => {};
    }, [currentPage, currentBatchSize, afterEquipmentSchemaId, getEquipmentSchemas]);

    useEffect(() => {
        console.log(equipmentSchemas);
    }, [equipmentSchemas]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddEquipment}
                onExportClick={() => {}}
                onFilterClick={handleFilterShow}
                isShowFilterForm={isFilterShown}
                filterForm={<EquipmentModelFilterForm />}
            />
            <EquipmentModelTable equipmentSchemas={equipmentSchemas}/>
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