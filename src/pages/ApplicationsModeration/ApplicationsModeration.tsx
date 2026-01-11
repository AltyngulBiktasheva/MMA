import {FC, useState} from "react";
import {Button, Calendar, Select} from "urfu-ui-kit-react";
import {ActionBar} from "../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../components/PaginationBar/PaginationBar.tsx";
import {ApplicationsModerationTable} from "./ApplicationsModerationTable.tsx";

const options = [
    {
        label: 'Не выбрано',
        value: 0,
    },
    {
        label: 'Согласовано',
        value: 1
    },
    {
        label: 'На модерации',
        value: 2,
    },
    {
        label: 'Отказано',
        value: 3
    }
];

export const ApplicationsModeration: FC = () => {
    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);

    const totalCount = 59;

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar onExportClick={() => {}} display={'left'}>
                <Button onClick={''} variant={'outline'}>Инструкция для модераторов</Button>
                <Calendar className={'width250'}/>
                <Select onChange={() => {}} options={options} className={'width250'}/>
            </ActionBar>
            <ApplicationsModerationTable/>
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