import {FC, useEffect, useState} from "react";
import {Search, TreeView} from "urfu-ui-kit-react";
import {ActionBar} from "../../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar.tsx";
import {CurrentPage, Nullable} from "../../../types/types.ts";
import {ResponsiblePersonsTable} from "./ResponsiblePersonsTable.tsx";
import {InstituteResponsibleResponseModel} from '../../../types/apiTypes.ts';
import {useInstituteCoordinators} from '../../../hooks/hooks.ts';

const options = [
    {
        id: 1,
        parentId: null,
        title: 'Корневая папка 1'
    },
    {
        id: 2,
        parentId: 1,
        title: 'Подпапка 1.1'
    },
    {
        id: 3,
        parentId: 1,
        title: 'Подпапка 1.2'
    },
    {
        id: 4,
        parentId: 2,
        title: 'Файл 1.1.1'
    },
    {
        id: 5,
        parentId: 2,
        title: 'Файл 1.1.2'
    },
    {
        id: 6,
        parentId: null,
        title: 'Корневая папка 2'
    },
    {
        id: 7,
        parentId: 6,
        title: 'Подпапка 2.1'
    },
    {
        id: 8,
        parentId: 7,
        title: 'Файл 2.1.1'
    }
];

type Option = {
    id: number;
    parentId: Nullable<number>;
    title: string;
}

interface ResponsiblePersonsTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const ResponsiblePersonsTablePage: FC<ResponsiblePersonsTablePageProps> = ({setCurrentPage}) => {
    const [option, setOption] = useState<Nullable<Option>>(null);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [instituteCoordinators, setInstituteCoordinators] = useState<InstituteResponsibleResponseModel | null>(null);
    const [afterInstituteCoordinatorId, setAfterInstituteCoordinatorId] = useState<number | string>(0);

    const totalCount = 59;

    const handleOptionChange = (value: Option) => {
        setOption(value);
    };

    const handleOptionClear = () => {
        setOption(null)
    }

    const handleAddResponsiblePerson = () => {
        setCurrentPage('createFormPage');
    }

    const handleSearchValueChange = () => {}

    const {
        getInstituteCoordinators,
    } = useInstituteCoordinators();

    useEffect(() => {
        const fetchInstituteCoordinators = async () => {
            const instituteCoordinators = await getInstituteCoordinators({
                page: currentPage,
                pageSize: currentBatchSize,
                afterInstituteResponsibleId: afterInstituteCoordinatorId,
                filter: null
            });

            if (+instituteCoordinators.count > 0) {
                setInstituteCoordinators(instituteCoordinators);
                setAfterInstituteCoordinatorId(instituteCoordinators.instituteResponsible.reduce((prev, current) => {
                    return (prev && prev.id > current.id) ? prev : current
                }).id)
            }
        };

        fetchInstituteCoordinators();

        return () => {};
    }, [currentPage, currentBatchSize, afterInstituteCoordinatorId, getInstituteCoordinators]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar onAddClick={handleAddResponsiblePerson} onExportClick={() => {}} display={'left'}>
                <TreeView data={options} isClearable onClick={handleOptionChange} onDelete={handleOptionClear} value={option?.title} className={'width300'}/>
                <Search onChange={handleSearchValueChange} placeholder={'Введите название типа'} className={'width300'}/>
            </ActionBar>
            <ResponsiblePersonsTable instituteResponsible={instituteCoordinators}/>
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