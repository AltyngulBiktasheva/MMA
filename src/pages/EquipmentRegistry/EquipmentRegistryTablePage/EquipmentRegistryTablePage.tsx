import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {
    EquipmentRegistryFilterForm
} from "../../../pageComponents/EquipmentRegistry/EquipmentRegistryFilterForm/EquipmentRegistryFilterForm";
import {EquipmentRegistryTable} from "./EquipmentRegistryTable";
import {CurrentPage} from "../../../types/types";
import {useEquipments, useEquipmentSchemas, useEquipmentTypes, useRooms} from '../../../hooks/hooks.ts';
import {
    EquipmentSchemaModel,
    EquipmentsFilterModel,
    EquipmentsResponseModel,
    EquipmentTypeModel,
    RoomModel
} from '../../../types/apiTypes.ts';

interface EquipmentRegistryTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentRegistryTablePage: FC<EquipmentRegistryTablePageProps> = ({setCurrentPage}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [afterEquipmentId, setAfterEquipmentId] = useState<number | string>(0);
    const [currentFilter, setCurrentFilter] = useState<EquipmentsFilterModel | null>(null);
    const [equipments, setEquipments] = useState<EquipmentsResponseModel | null>(null);

    const [rooms, setRooms] = useState<RoomModel[]>([]);
    const [equipmentTypes, setEquipmentTypes] = useState<EquipmentTypeModel[]>([]);
    const [equipmentSchemas, setEquipmentSchemas] = useState<EquipmentSchemaModel[]>([]);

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
                filter: currentFilter,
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
    }, [currentPage, currentBatchSize, afterEquipmentId, currentFilter, getEquipments]);

    const {
        getRooms,
    } = useRooms();

    const {
        getEquipmentTypes,
    } = useEquipmentTypes();

    const {
        getEquipmentSchemas,
    } = useEquipmentSchemas();

    useEffect(() => {
        const fetchRooms = async () => {
            const rooms = await getRooms({
                page: 1,
                pageSize: 1000000,
                afterRoomId: 0,
                filter: null
            });

            setRooms(rooms.rooms);
        };
        const fetchEquipmentTypes = async () => {
            const equipmentTypes = await getEquipmentTypes({
                page: 1,
                pageSize: 1000000,
                afterEquipmentTypeId: 0,
                filter: null
            });

            setEquipmentTypes(equipmentTypes.equipmentTypes);
        };
        const fetchEquipmentSchemas = async () => {
            const equipmentSchemas = await getEquipmentSchemas({
                page: 1,
                pageSize: 1000000,
                afterEquipmentSchemaId: 0,
                filter: null
            });

            setEquipmentSchemas(equipmentSchemas.equipmentSchemas);
        };

        fetchRooms();
        fetchEquipmentTypes();
        fetchEquipmentSchemas();

        return () => {};
    }, [getRooms, getEquipmentTypes, getEquipmentSchemas]);

    const handleFiltersChange = (item: EquipmentsFilterModel) => {
        setCurrentFilter(item);
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddEquipment}
                onExportClick={() => {}}
                onFilterClick={handleFilterClick}
                filterForm={<EquipmentRegistryFilterForm
                    onFilterFormSave={handleFiltersChange}
                    rooms={rooms}
                    equipmentTypes={equipmentTypes}
                    equipmentSchemas={equipmentSchemas}
                />}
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