import {FC, useEffect, useState} from "react";
import {CurrentPage} from "../../../types/types";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {AdministrationOperatorDepartmentTable} from "./AdministrationOperatorDepartmentTable";
import '../styles.css';
import {
    OperatorDepartmentTablePageFilterForm
} from "../../../pageComponents/OperatorDepartmentTablePageFilterForm/OperatorDepartmentTablePageFilterForm.tsx";
import {useOperatorDepartments} from '../../../hooks/hooks.ts';
import {
    EquipmentSchemasFilterModel,
    OperatorDepartmentsFilterModel,
    OperatorDepartmentsResponseModel
} from '../../../types/apiTypes.ts';

interface AdministrationOperatorDepartmentTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AdministrationOperatorDepartmentTablePage: FC<AdministrationOperatorDepartmentTablePageProps> = ({setCurrentPage}) => {
    const [isFilterShown, setIsFilterShown] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [afterOperatorDepartmentId, setAfterOperatorDepartmentId] = useState<number | string>(0);
    const [currentFilter, setCurrentFilter] = useState<OperatorDepartmentsFilterModel | null>(null);
    const [operatorDepartments, setOperatorDepartments] = useState<OperatorDepartmentsResponseModel | null>(null);

    const totalCount = 59;

    const handleOnFilterClick = () => {
        setIsFilterShown((prevState) => !prevState);
    };

    const handleAddOperatorDepartment = () => {
        setCurrentPage('createFormPage');
    };

    const {
        getOperatorDepartments,
    } = useOperatorDepartments();

    useEffect(() => {
        const fetchOperatorDepartments = async () => {
            const operatorDepartments = await getOperatorDepartments({
                page: currentPage,
                pageSize: currentBatchSize,
                afterOperatorDepartmentId: afterOperatorDepartmentId,
                filter: currentFilter,
            });

            // Если id string и не число, то не заработает
            if (+operatorDepartments.count > 0) {
                setOperatorDepartments(operatorDepartments);
                setAfterOperatorDepartmentId(operatorDepartments.operatorDepartments.reduce((prev, current) => {
                    return (prev && prev.id > current.id) ? prev : current
                }).id)
            }
        };

        fetchOperatorDepartments();

        return () => {};
    }, [currentPage, currentBatchSize, afterOperatorDepartmentId, currentFilter, getOperatorDepartments]);

    const handleFiltersChange = (item: EquipmentSchemasFilterModel) => {
        setCurrentFilter(item);
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddOperatorDepartment}
                onExportClick={() => {}}
                onFilterClick={handleOnFilterClick}
                isShowFilterForm={isFilterShown}
                filterForm={<OperatorDepartmentTablePageFilterForm onFilterFormSave={handleFiltersChange}/>}
            />
            <AdministrationOperatorDepartmentTable operatorDepartments={operatorDepartments}/>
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