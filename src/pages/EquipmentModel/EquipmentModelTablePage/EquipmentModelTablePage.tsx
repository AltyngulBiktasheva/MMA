import {FC, useState} from "react";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {CurrentPage} from "../../../types/types";
import {EquipmentModelTable} from "./EquipmentModelTable";
import {
    EquipmentModelFilterForm
} from "../../../pageComponents/EquipmentModel/EquipmentModelFilterForm/EquipmentModelFilterForm.tsx";

interface EquipmentModelTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentModelTablePage: FC<EquipmentModelTablePageProps> = ({setCurrentPage}) => {
    const [isFilterShown, setIsFilterShown] = useState(false);

    const handleFilterShow = () => {
        setIsFilterShown((prevState) => !prevState);
    }

    const handleAddEquipment = () => {
        setCurrentPage('createFormPage');
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddEquipment}
                onExportClick={() => {}}
                onFilterClick={handleFilterShow}
                isShowFilterForm={isFilterShown}
                filterForm={<EquipmentModelFilterForm />}
            />
            <PaginationBar/>
            <EquipmentModelTable/>
            <PaginationBar/>
        </div>
    )
}