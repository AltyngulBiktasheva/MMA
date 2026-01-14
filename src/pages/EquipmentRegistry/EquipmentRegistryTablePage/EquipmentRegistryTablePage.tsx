import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {
    EquipmentRegistryFilterForm
} from "../../../pageComponents/EquipmentRegistry/EquipmentRegistryFilterForm/EquipmentRegistryFilterForm";
import {EquipmentRegistryTable} from "./EquipmentRegistryTable";
import {CurrentPage} from "../../../types/types";
import {useEquipments} from '../../../hooks/hooks.ts';
import {EquipmentsResponseModel} from '../../../types/apiTypes.ts';

interface EquipmentRegistryTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentRegistryTablePage: FC<EquipmentRegistryTablePageProps> = ({setCurrentPage}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [equipments, setEquipments] = useState<EquipmentsResponseModel | null>(null);
    const [afterEquipmentId, setAfterEquipmentId] = useState<number | string>(0);

    const totalCount = 59;

    const handleFilterClick = () => {
        setIsFilterOpened(!isFilterOpened);
    }

    const handleAddEquipment = () => {
        setCurrentPage('createFormPage');
    }

    const {
        getEquipments,
    } = useEquipments();

    useEffect(() => {
        const fetchEquipments = async () => {
            const equipments = await getEquipments({
                page: currentPage,
                pageSize: currentBatchSize,
                afterEquipmentId: afterEquipmentId,
                filter: null
            });

            // Если equipment count будет не цифрой, то будет ошибка
            if (+equipments.count > 0) {
                setEquipments(equipments);
                setAfterEquipmentId(equipments.equipments.reduce((prev, current) => {
                    return (prev && prev.id > current.id) ? prev : current
                }).id)
            }
        };

        fetchEquipments();

        return () => {};
    }, [currentPage, currentBatchSize, afterEquipmentId, getEquipments]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddEquipment}
                onExportClick={() => {}}
                onFilterClick={handleFilterClick}
                filterForm={<EquipmentRegistryFilterForm/>}
                isShowFilterForm={isFilterOpened}
            />
            <EquipmentRegistryTable equipments={equipments}/>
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