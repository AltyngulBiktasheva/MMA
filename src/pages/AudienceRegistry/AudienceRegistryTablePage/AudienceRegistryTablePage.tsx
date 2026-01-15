import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {
    AudienceRegistryFilterForm
} from "../../../pageComponents/AudienceRegistry/AudienceRegistryFilterForm/AudienceRegistryFilterForm";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {FC, useEffect, useState} from "react";
import '../AudienceRegistry.css';
import {AudienceRegistryTable} from "./AudienceRegistryTable";
import {CurrentPage, Nullable} from "../../../types/types";
import {RoomsFilterModel, RoomsResponseModel} from '../../../types/apiTypes.ts';
import {useRooms} from '../../../hooks/hooks.ts';

interface AudienceRegistryTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AudienceRegistryTablePage: FC<AudienceRegistryTablePageProps> = ({setCurrentPage}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);
    const [filters, setFilters] = useState<Nullable<RoomsFilterModel>>(null);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [rooms, setRooms] = useState<RoomsResponseModel | null>(null);
    const [afterRoomId, setAfterRoomId] = useState<number | string>(0);

    const totalCount = 59;

    const handleFilterClick = () => {
        setIsFilterOpened(!isFilterOpened);
    }

    const handleAddAudience = () => {
        setCurrentPage('createFormPage');
    }

    const {
        getRooms,
    } = useRooms();

    useEffect(() => {
        const fetchRooms = async () => {
            const rooms = await getRooms({
                page: currentPage,
                pageSize: currentBatchSize,
                afterRoomId: afterRoomId,
                filter: filters
            });

            setRooms(rooms);
            setAfterRoomId(rooms.rooms.reduce((prev, current) => {
                return (prev && prev.id > current.id) ? prev : current
            }).id)
        };

        fetchRooms();

        return () => {};
    }, [currentPage, currentBatchSize, afterRoomId, getRooms, filters]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddAudience}
                onExportClick={() => {}}
                onFilterClick={handleFilterClick}
                filterForm={<AudienceRegistryFilterForm setFilters={setFilters}/>}
                isShowFilterForm={isFilterOpened}
            />
            <AudienceRegistryTable rooms={rooms}/>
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
