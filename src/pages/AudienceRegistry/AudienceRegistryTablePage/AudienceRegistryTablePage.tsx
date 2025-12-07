import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {Button} from "../../../components/ActionComponents/Button/Button";
import {SearchInput} from "../../../components/ActionComponents/SearchInput/SearchInput";
import {
    AudienceRegistryFilterForm
} from "../../../pageComponents/AudienceRegistryFilterForm/AudienceRegistryFilterForm";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {FC, useState} from "react";
import '../AudienceRegistry.css';
import {AudienceRegistryTable} from "./AudienceRegistryTable";
import {CurrentPage} from "../../../types/types";

interface AudienceRegistryTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AudienceRegistryTablePage: FC<AudienceRegistryTablePageProps> = ({setCurrentPage}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const onClick = () => {
        setIsFilterOpened(!isFilterOpened);
    }

    const handleAddAudience = () => {
        setCurrentPage('createFormPage');
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar>
                <Button content={'Добавить'} onClick={handleAddAudience}/>
                <Button content={'Экспортировать'} />
                <SearchInput id={'action_bar0'} width={'calc(100% - (212px + 165px + 145px) - (16px * 3))'}/>
                <Button content={'Показать фильтры'} type={'filter'} onClick={onClick}/>
                {isFilterOpened && <AudienceRegistryFilterForm/>}
            </ActionBar>
            <PaginationBar/>
            <AudienceRegistryTable/>
            <PaginationBar/>
        </div>
    )
}