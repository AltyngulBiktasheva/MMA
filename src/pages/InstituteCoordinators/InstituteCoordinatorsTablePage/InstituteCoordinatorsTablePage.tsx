import {FC, useEffect, useState} from "react";
import {Search, TreeView} from "urfu-ui-kit-react";
import {ActionBar} from "../../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar.tsx";
import {CurrentPage, Option} from "../../../types/types.ts";
import {InstituteCoordinatorsTable} from "./InstituteCoordinatorsTable.tsx";
import {
    InstituteDepartmentResponseModel,
    InstituteCoordinatorsFilterModel,
    InstituteCoordinatorsResponseModel,
} from '../../../types/apiTypes.ts';
import {useInstituteCoordinators} from '../../../hooks/hooks.ts';

interface InstituteCoordinatorsTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const InstituteCoordinatorsTablePage: FC<InstituteCoordinatorsTablePageProps> = ({setCurrentPage}) => {
    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [currentFilter, setCurrentFilter] = useState<InstituteCoordinatorsFilterModel | null>(null);
    const [departments, setDepartments] = useState<InstituteDepartmentResponseModel[]>([]);
    const [instituteCoordinators, setInstituteCoordinators] = useState<InstituteCoordinatorsResponseModel | null>(null);

    const [pageCount, setPageCount] = useState(1);

    const handleOptionChange = (value: Option) => {
        setCurrentFilter({
            coordinator: currentFilter?.coordinator,
            instituteId: { value: value.title, sortDirection: 'None' },
        });
    };

    const handleOptionClear = () => {
        setCurrentFilter({
            coordinator: currentFilter?.coordinator,
            instituteId: null,
        });
    }

    const handleAddInstituteCoordinator = () => {
        setCurrentPage('createFormPage');
    }

    const handleSearchValueChange = (item: string) => {
        setCurrentFilter({
            coordinator: { value: item, sortDirection: 'None' },
            instituteId: currentFilter?.instituteId
        });
    }

    const {
        getInstituteCoordinators,
        getDepartmentsList,
    } = useInstituteCoordinators();

    useEffect(() => {
        const fetchDepartments = async () => {
            const departments = await getDepartmentsList();
            if (departments.length > 0) { setDepartments(departments); }
        };

        fetchDepartments();
    }, [getDepartmentsList]);

    useEffect(() => {
        const fetchInstituteCoordinators = async () => {
            const instituteCoordinators = await getInstituteCoordinators({
                page: currentPage,
                pageSize: currentBatchSize,
                filter: currentFilter,
            });

            if (instituteCoordinators.instituteCoordinators.length > 0) {
                setPageCount(Math.ceil(+instituteCoordinators.totalCount / currentBatchSize));
                setInstituteCoordinators(instituteCoordinators);
            }
        };


        fetchInstituteCoordinators();

        return () => {};
    }, [currentPage, currentBatchSize, currentFilter, getInstituteCoordinators]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar onAddClick={handleAddInstituteCoordinator} onExportClick={() => {}} display={'left'}>
                <TreeView
                    data={departments.map((department) => {
                        return { id: department.id, title: department.instituteName, parentId: department.parentId }
                    })}
                    onClick={handleOptionChange}
                    onDelete={handleOptionClear}
                    value={currentFilter?.instituteId?.value}
                    className={'width300'}
                    isClearable
                />
                <Search
                    onChange={(e: any) => handleSearchValueChange(e.target.value)}
                    placeholder={'Введите имя ответственного'}
                    value={currentFilter?.coordinator?.value}
                    className={'width300'}
                />
            </ActionBar>
            <InstituteCoordinatorsTable instituteCoordinators={instituteCoordinators}/>
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={pageCount}
            />
        </div>
    )
}