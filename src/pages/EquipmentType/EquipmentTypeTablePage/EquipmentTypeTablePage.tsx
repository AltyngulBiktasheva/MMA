import {FC, useEffect, useState} from "react";
import {Search, } from "urfu-ui-kit-react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {CurrentPage} from "../../../types/types";
import {EquipmentTypeTable} from "./EquipmentTypeTable";
import {useEquipmentTypes} from '../../../hooks/hooks.ts';
import {EquipmentTypesFilterModel, EquipmentTypesResponseModel} from '../../../types/apiTypes.ts';

interface EquipmentTypeTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentTypeTablePage: FC<EquipmentTypeTablePageProps> = ({setCurrentPage}) => {
    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [afterEquipmentTypeId, setAfterEquipmentTypeId] = useState<number | string>(0);
    const [currentFilter, setCurrentFilter] = useState<EquipmentTypesFilterModel | null>(null);
    const [equipmentTypes, setEquipmentTypes] = useState<EquipmentTypesResponseModel | null>(null);

    const [totalPageCount, setTotalPageCount] = useState<number>(0);

    const handleAddEquipmentType = () => {
        setCurrentPage('createFormPage');
    }

    const handleSearchValueChange = (item: string) => {
        setCurrentFilter({ name: { value: item, sortDirection: 'None' } });
    }

    const {
        getEquipmentTypes,
    } = useEquipmentTypes();

    useEffect(() => {
        const fetchEquipmentTypes = async () => {
            const equipmentTypes = await getEquipmentTypes({
                page: currentPage,
                pageSize: currentBatchSize,
                afterEquipmentTypeId: afterEquipmentTypeId,
                filter: currentFilter,
            });

            console.log(equipmentTypes, currentFilter);

            setEquipmentTypes(equipmentTypes);
            setTotalPageCount(Math.ceil(equipmentTypes.equipmentTypes.length / currentBatchSize));
            setAfterEquipmentTypeId(equipmentTypes.equipmentTypes.reduce((prev, current) => {
                return (prev && prev.id > current.id) ? prev : current
            }).id)
        };

        fetchEquipmentTypes();
    }, [currentPage, currentBatchSize, afterEquipmentTypeId, currentFilter, getEquipmentTypes]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar onAddClick={handleAddEquipmentType} onExportClick={() => {}} display={'left'}>
                <Search onChange={(e: any) => handleSearchValueChange(e.target.value)} placeholder={'Введите название типа'} value={currentFilter?.name?.value} className={'width300'}/>
            </ActionBar>
            <EquipmentTypeTable equipmentTypes={equipmentTypes}/>
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={totalPageCount}
            />
        </div>
    )
}