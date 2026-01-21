import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {
    EquipmentRegistryFilterForm
} from "../../../pageComponents/EquipmentRegistry/EquipmentRegistryFilterForm/EquipmentRegistryFilterForm";
import {EquipmentRegistryTable} from "./EquipmentRegistryTable";
import {useRoomMappings} from "../../../hooks/roomMappings.ts";
import {useAppContext} from "../../../contexts/AppContext.tsx";

interface EquipmentRegistryTablePageProps {
    onCreateClick: () => void;
}

export const EquipmentRegistryTablePage: FC<EquipmentRegistryTablePageProps> = ({onCreateClick}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);

    const {roomMappings, setRoomMappings, resetRoomMappings} = useRoomMappings();

    const handleFilterClick = () => {
        setIsFilterOpened(!isFilterOpened);
    }

    const {equipments, rooms, equipmentSchemas, equipmentTypes} = useAppContext();

    const {
        filters,
        setEquipmentFilters,
        equipmentsList,
        fetchEquipments,
        resetFilters,
    } = equipments;

    const {
        roomsList,
        fetchRooms,
    } = rooms;

    const {
        equipmentTypesList,
        fetchEquipmentTypes,
    } = equipmentTypes;

    const {
        equipmentSchemasList,
        fetchEquipmentSchemas,
    } = equipmentSchemas;

    useEffect(() => {
        return () => {
            resetFilters();
        }
    }, []);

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
                onAddClick={onCreateClick}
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
            <EquipmentRegistryTable equipmentsList={equipmentsList.data} roomMappings={roomMappings} />
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={equipmentsList.pagination.totalCount}
            />
        </div>
    )
}