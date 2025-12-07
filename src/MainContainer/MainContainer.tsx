import {FC, useState} from 'react'
import {PageContainer} from "../pages/PageContainer/PageContainer";
import {AudienceRegistry} from "../pages/AudienceRegistry/AudienceRegistry";
import {PageType} from "../pages/pageType";
import {EquipmentRegistry} from "../pages/EquipmentRegistry/EquipmentRegistry";
import {AdministrationOperatorDepartment} from "../pages/AdministrationOperatorDepartment/AdministrationOperatorDepartment";
import {EquipmentType} from "../pages/EquipmentType/EquipmentType";
import {EquipmentModel} from "../pages/EquipmentModel/EquipmentModel";

export const MainContainer: FC = () => {
    const [currentPage, setCurrentPage] = useState<PageType>('EquipmentModel');

    const getCurrentPage = () => {
        switch (currentPage) {
            case "AudienceRegistry":
                return <AudienceRegistry />;
            case "EquipmentRegistry":
                return <EquipmentRegistry />;
            case "AdministrationOperatorDepartment":
                return <AdministrationOperatorDepartment />;
            case "EquipmentType":
                return <EquipmentType />
            case "EquipmentModel":
                return <EquipmentModel/>
            default:
                return null;
        }
    };

    return (
        <PageContainer pageType={currentPage}>
            {getCurrentPage()}
        </PageContainer>
    );
};