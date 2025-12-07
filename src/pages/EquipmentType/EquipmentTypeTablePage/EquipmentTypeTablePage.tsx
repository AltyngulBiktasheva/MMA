import {FC} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {Button} from "../../../components/ActionComponents/Button/Button";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {CurrentPage} from "../../../types/types";
import {EquipmentTypeTable} from "./EquipmentTypeTable";

interface EquipmentTypeTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentTypeTablePage: FC<EquipmentTypeTablePageProps> = ({setCurrentPage}) => {
    const handleAddEquipmentType = () => {
        setCurrentPage('createFormPage');
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar>
                <Button content={'Добавить'} onClick={handleAddEquipmentType}/>
                <Button content={'Экспортировать'} />
            </ActionBar>
            <PaginationBar/>
            <EquipmentTypeTable/>
            <PaginationBar/>
        </div>
    )
}