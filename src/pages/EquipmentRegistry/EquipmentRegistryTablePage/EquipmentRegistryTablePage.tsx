import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {
    EquipmentRegistryFilterForm
} from "../../../pageComponents/EquipmentRegistry/EquipmentRegistryFilterForm/EquipmentRegistryFilterForm";
import {EquipmentRegistryTable} from "./EquipmentRegistryTable";
import {CurrentPage} from "../../../types/types";
import {useEquipments, useEquipmentSchemas, useEquipmentTypes, useRooms} from '../../../store/hooks.ts';
import {useRoomMappings} from "../../../hooks/roomMappings.ts";

interface EquipmentRegistryTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentRegistryTablePage: FC<EquipmentRegistryTablePageProps> = ({setCurrentPage}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);

    const {roomMappings, setRoomMappings, resetRoomMappings} = useRoomMappings();

    const handleFilterClick = () => {
        setIsFilterOpened(!isFilterOpened);
    }

    const handleAddEquipment = () => {
        setCurrentPage('createFormPage');
    }

    const {
        filters,
        setEquipmentFilters,
        equipmentsList,
        fetchEquipments,
    } = useEquipments();

    const {
        roomsList,
        fetchRooms,
    } = useRooms();

    const {
        equipmentTypesList,
        fetchEquipmentTypes,
    } = useEquipmentTypes();

    const {
        equipmentSchemasList,
        fetchEquipmentSchemas,
    } = useEquipmentSchemas();

    useEffect(() => {
        fetchEquipments({
            page: currentPage,
            pageSize: currentBatchSize,
            filter: filters,
        });
    }, [currentPage, currentBatchSize, filters]);

    useEffect(() => {
        fetchRooms({
            page: 1,
            pageSize: 100,
            filter: null
        });
        fetchEquipmentTypes({
            page: 1,
            pageSize: 100,
            filter: null
        });
        fetchEquipmentSchemas({
            page: 1,
            pageSize: 100,
            filter: null
        });
    }, []);

    useEffect(() => {
        if (!roomsList.data) {
            resetRoomMappings();
            return;
        }

        for (let room of roomsList.data) {
            setRoomMappings(room.id, room.name);
        }
    }, [roomsList])

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddEquipment}
                onExportClick={() => {}}
                onFilterClick={handleFilterClick}
                filterForm={<EquipmentRegistryFilterForm
                    setFilters={setEquipmentFilters}
                    rooms={roomsList.data || []}
                    equipmentTypes={equipmentTypesList.data || []}
                    equipmentSchemas={equipmentSchemasList.data || []}
                />}
                isShowFilterForm={isFilterOpened}
            />
            <EquipmentRegistryTable equipments={equipmentsList.data} roomMappings={roomMappings} setCurrentPage={setCurrentPage}/>
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={equipmentsList.pagination.totalPages}
            />
        </div>
    )
}