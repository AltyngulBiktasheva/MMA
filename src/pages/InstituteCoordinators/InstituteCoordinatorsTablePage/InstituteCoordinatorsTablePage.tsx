import {FC, useEffect, useState} from "react";
import {Search, TreeView} from "urfu-ui-kit-react";
import {ActionBar} from "../../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar.tsx";
import {Nullable, Option} from "../../../types/types.ts";
import {InstituteCoordinatorsTable} from "./InstituteCoordinatorsTable.tsx";
import {
    InstituteDepartmentResponseModel,
} from '../../../types/apiTypes.ts';
import {useAppContext} from "../../../contexts/AppContext.tsx";

interface InstituteCoordinatorsTablePageProps {
    onCreateClick: () => void;
}

export const InstituteCoordinatorsTablePage: FC<InstituteCoordinatorsTablePageProps> = ({onCreateClick}) => {
    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [departments, setDepartments] = useState<InstituteDepartmentResponseModel[]>([]);
    const [option, setOption] = useState<Nullable<Option>>(null);

    const handleOptionChange = (value: Option) => {
        setInstituteResponsibleFilters({
            ...filters,
            instituteId: { value: value.id, sortDirection: 'None' },
        });

        setOption(value);
    };

    const handleOptionClear = () => {
        setInstituteResponsibleFilters({
            ...filters,
            instituteId: null,
        });

        setOption(null);
    }

    const handleSearchValueChange = (item: string) => {
        setInstituteResponsibleFilters({
            ...filters,
            coordinator: { value: item, sortDirection: 'None' },
        });
    }

    const {instituteCoordinators} = useAppContext();

    const {
        instituteCoordinatorsList,
        departmentsList,
        filters,
        setInstituteResponsibleFilters,
        fetchInstituteCoordinators,
        fetchDepartmentsList,
        resetFilters
    } = instituteCoordinators;

    useEffect(() => {
        return () => {
            resetFilters();
        }
    }, []);

    useEffect(() => {
        if (!departmentsList.data) {
            setDepartments([]);
        } else {
            setDepartments(departmentsList.data);
        }
    }, [departmentsList]);

    useEffect(() => {
        fetchInstituteCoordinators({
            page: currentPage,
            pageSize: currentBatchSize,
            filter: filters
        });
    }, [currentPage, currentBatchSize, filters]);

    useEffect(() => {
        fetchDepartmentsList()
    }, []);

    const getTreeViewOptions = () => {
        return departments.map((department) => {
            return { id: department.id, title: department.instituteName, parentId: department.parentId }
        })
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar onAddClick={onCreateClick} onExportClick={() => {}} display={'left'}>
                <TreeView
                    data={getTreeViewOptions()}
                    onClick={handleOptionChange}
                    onDelete={handleOptionClear}
                    value={option?.title}
                    className={'width300'}
                    isClearable
                />
                <Search
                    onChange={(e: any) => handleSearchValueChange(e.target.value)}
                    placeholder={'Введите имя ответственного'}
                    value={filters?.coordinator?.value}
                    className={'width300'}
                />
            </ActionBar>
            <InstituteCoordinatorsTable instituteCoordinatorsList={instituteCoordinatorsList.data} />
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={instituteCoordinatorsList.pagination.totalCount}
            />
        </div>
    )
}