import { FC, useEffect, useState } from "react";
import { Search } from "urfu-ui-kit-react";
import { ActionBar } from "../../../components/ActionBar/ActionBar";
import { PaginationBar } from "../../../components/PaginationBar/PaginationBar";
import { EquipmentTypeTable } from "./EquipmentTypeTable";
import {useAppContext} from "../../../contexts/AppContext.tsx";

interface EquipmentTypeTablePageProps {
    onCreateClick: () => void;
}

export const EquipmentTypeTablePage: FC<EquipmentTypeTablePageProps> = ({ onCreateClick }) => {
    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [searchValue, setSearchValue] = useState('');

    const {equipmentTypes} = useAppContext();

    const {
        equipmentTypesList,
        filters,
        fetchEquipmentTypes,
        setEquipmentTypesFilters,
        resetFilters,
    } = equipmentTypes;

    useEffect(() => {
        return () => {
            resetFilters();
        }
    }, []);

    const handleSearchValueChange = (value: string) => {
        setSearchValue(value);
        if (value.trim()) {
            setEquipmentTypesFilters({ name: { value: value.trim(), sortDirection: 'None' } });
            console.log('HERE');
        } else {
            resetFilters();
        }
        setCurrentPageNumber(1);
    };

    useEffect(() => {
        console.log(
            `Request to equipment types send
            filters: `, filters, `
            pagination (page, batch): `, currentPage, currentBatchSize
        );
        fetchEquipmentTypes({
            page: currentPage,
            pageSize: currentBatchSize,
            filter: filters,
        });
    }, [currentPage, currentBatchSize, filters]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={onCreateClick}
                onExportClick={() => {}}
                display={'left'}
            >
                <Search
                    onChange={(e: any) => handleSearchValueChange(e.target.value)}
                    placeholder={'Введите название типа'}
                    value={searchValue}
                    className={'width300'}
                />
            </ActionBar>
            <EquipmentTypeTable
                equipmentTypesList={equipmentTypesList.data}
            />
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={equipmentTypesList.pagination.totalCount}
            />
        </div>
    );
};