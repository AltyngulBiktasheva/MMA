import {FC, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {Button} from "../../../components/ActionComponents/Button/Button";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {CurrentPage} from "../../../types/types";
import {EquipmentModelTable} from "./EquipmentModelTable";

interface EquipmentModelTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentModelTablePage: FC<EquipmentModelTablePageProps> = ({setCurrentPage}) => {
    const handleAddEquipment = () => {
        setCurrentPage('createFormPage');
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar>
                <Button content={'Добавить'} onClick={handleAddEquipment}/>
                <Button content={'Экспортировать'} />
            </ActionBar>
            <PaginationBar/>
            <EquipmentModelTable/>
            <PaginationBar/>
        </div>
    )
}