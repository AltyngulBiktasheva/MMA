import {FC} from "react";
import {CurrentPage} from "../../../types/types";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {Button} from "../../../components/ActionComponents/Button/Button";
import {SearchInput} from "../../../components/ActionComponents/SearchInput/SearchInput";
import {
    AudienceRegistryFilterForm
} from "../../../pageComponents/AudienceRegistryFilterForm/AudienceRegistryFilterForm";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {AudienceRegistryTable} from "../../AudienceRegistry/AudienceRegistryTablePage/AudienceRegistryTable";
import {AdministrationOperatorDepartmentTable} from "./AdministrationOperatorDepartmentTable";

interface AdministrationOperatorDepartmentTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AdministrationOperatorDepartmentTablePage: FC<AdministrationOperatorDepartmentTablePageProps> = ({setCurrentPage}) => {
    const handleAddAudience = () => {
        setCurrentPage('createFormPage');
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar>
                <Button content={'Добавить'} onClick={handleAddAudience}/>
                <Button content={'Экспортировать'} />
                <SearchInput id={'action_bar0'} width={'calc(100% - (165px + 213px) - (16px * 2))'}/>
            </ActionBar>
            <PaginationBar/>
            <AdministrationOperatorDepartmentTable/>
            <PaginationBar/>
        </div>
    )
}