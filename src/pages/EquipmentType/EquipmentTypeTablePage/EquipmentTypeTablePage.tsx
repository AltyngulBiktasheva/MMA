import {FC, useEffect, useState} from "react";
import {Search, } from "urfu-ui-kit-react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {CurrentPage} from "../../../types/types";
import {EquipmentTypeTable} from "./EquipmentTypeTable";
import {useEquipmentTypes} from '../../../hooks/hooks.ts';
import {EquipmentTypesResponseModel} from '../../../types/apiTypes.ts';

interface EquipmentTypeTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentTypeTablePage: FC<EquipmentTypeTablePageProps> = ({setCurrentPage}) => {
    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [equipmentTypes, setEquipmentTypes] = useState<EquipmentTypesResponseModel | null>(null);
    const [afterEquipmentTypeId, setAfterEquipmentTypeId] = useState<number | string>(0);

    const totalCount = 59;

    const handleAddEquipmentType = () => {
        setCurrentPage('createFormPage');
    }

    const handleSearchValueChange = () => {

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
                filter: null
            });

            setEquipmentTypes(equipmentTypes);
            setAfterEquipmentTypeId(equipmentTypes.equipmentTypes.reduce((prev, current) => {
                return (prev && prev.id > current.id) ? prev : current
            }).id)
        };

        fetchEquipmentTypes();

        return () => {};
    }, [currentPage, currentBatchSize, afterEquipmentTypeId, getEquipmentTypes]);

    useEffect(() => {
        console.log(equipmentTypes);
    }, [equipmentTypes]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar onAddClick={handleAddEquipmentType} onExportClick={() => {}} display={'left'}>
                <Search onChange={handleSearchValueChange} placeholder={'Введите название типа'} className={'width300'}/>
            </ActionBar>
            <EquipmentTypeTable equipmentTypes={equipmentTypes}/>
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