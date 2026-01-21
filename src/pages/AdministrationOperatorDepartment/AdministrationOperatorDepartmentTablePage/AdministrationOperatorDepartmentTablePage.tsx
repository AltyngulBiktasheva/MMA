import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {AdministrationOperatorDepartmentTable} from "./AdministrationOperatorDepartmentTable";
import '../styles.css';
import {
    OperatorDepartmentTablePageFilterForm
} from "../../../pageComponents/OperatorDepartmentTablePageFilterForm/OperatorDepartmentTablePageFilterForm.tsx";
import {useAppContext} from "../../../contexts/AppContext.tsx";

interface AdministrationOperatorDepartmentTablePageProps {
    onCreateClick: () => void;
}

export const AdministrationOperatorDepartmentTablePage: FC<AdministrationOperatorDepartmentTablePageProps> = ({onCreateClick}) => {
    const {operatorDepartments} = useAppContext();
    const {
        operatorsList,
        fetchOperatorsList,
        operatorDepartmentsList,
        fetchOperatorDepartments,
        filters,
        setOperatorDepartmentsFilters,
        resetFilters
    } = operatorDepartments;

    const [isFilterShown, setIsFilterShown] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(operatorDepartmentsList.pagination.pageSize);

    useEffect(() => {
        return () => {
            resetFilters();
        }
    }, []);

    useEffect(() => {
        fetchOperatorDepartments({
            page: currentPage,
            pageSize: currentBatchSize,
            filter: filters
        });
    }, [filters, currentPage, currentBatchSize]);

    useEffect(() => {
        fetchOperatorsList();
    }, []);

    const handleOnFilterClick = () => {
        setIsFilterShown((prevState) => !prevState);
    };

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={onCreateClick}
                onExportClick={() => {}}
                onFilterClick={handleOnFilterClick}
                isShowFilterForm={isFilterShown}
                filterForm={<OperatorDepartmentTablePageFilterForm setFilters={setOperatorDepartmentsFilters}/>}
            />
            <AdministrationOperatorDepartmentTable operatorDepartmentsList={operatorDepartmentsList.data} operators={operatorsList.data} />
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={operatorDepartmentsList.pagination.totalCount}
            />
        </div>
    )
}