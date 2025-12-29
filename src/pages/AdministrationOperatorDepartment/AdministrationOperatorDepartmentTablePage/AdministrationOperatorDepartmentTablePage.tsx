import {FC} from "react";
import {CurrentPage} from "../../../types/types";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {Button, Search} from "urfu-ui-kit-react"
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {AdministrationOperatorDepartmentTable} from "./AdministrationOperatorDepartmentTable";
import '../styles.css';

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
                <Button onClick={handleAddAudience}>Добавить</Button>
                <Button>Экспортировать</Button>
                <Search className={'search'}></Search>
            </ActionBar>
            <PaginationBar/>
            <AdministrationOperatorDepartmentTable/>
            <PaginationBar/>
        </div>
    )
}