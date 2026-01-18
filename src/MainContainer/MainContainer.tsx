import {FC, useState, useEffect} from 'react';
import {PageContainer} from "../pages/PageContainer/PageContainer";
import {AudienceRegistry} from "../pages/AudienceRegistry/AudienceRegistry";
import {PageType} from "../pages/pageType";
import {EquipmentRegistry} from "../pages/EquipmentRegistry/EquipmentRegistry";
import {
    AdministrationOperatorDepartment
} from "../pages/AdministrationOperatorDepartment/AdministrationOperatorDepartment";
import {EquipmentType} from "../pages/EquipmentType/EquipmentType";
import {EquipmentModel} from "../pages/EquipmentModel/EquipmentModel";
import {Schedule} from "../pages/Schedule/Schedule.tsx";
import {InstituteCoordinators} from "../pages/InstituteCoordinators/InstituteCoordinators.tsx";
import {ApplicationsModeration} from "../pages/ApplicationsModeration/ApplicationsModeration.tsx";
import {Information} from "../pages/Information/Information.tsx";
import {BookingRequests} from "../pages/BookingRequests/BookingRequests.tsx";
import {Menu} from "../components/Menu/Menu.tsx";
import {Nullable} from "../types/types.ts";

const ACTIVE_SECTION_KEY = 'main_container_active_section';

export const MainContainer: FC = () => {
    const [activeSection, setActiveSection] = useState<Nullable<PageType>>(() => {
        const saved = localStorage.getItem(ACTIVE_SECTION_KEY);
        return (saved ? saved : 'AudienceRegistry') as PageType;
    });

    useEffect(() => {
        if (!activeSection) {
            localStorage.setItem(ACTIVE_SECTION_KEY, 'AudienceRegistry');
            return;
        }

        localStorage.setItem(ACTIVE_SECTION_KEY, activeSection);
    }, [activeSection]);

    const getCurrentPage = () => {
        switch (activeSection) {
            case "AudienceRegistry":
                return <AudienceRegistry/>;
            case "EquipmentRegistry":
                return <EquipmentRegistry/>;
            case "AdministrationOperatorDepartment":
                return <AdministrationOperatorDepartment/>;
            case "EquipmentType":
                return <EquipmentType/>
            case "EquipmentModel":
                return <EquipmentModel/>
            case "Schedule":
                return <Schedule/>
            case "InstituteCoordinators":
                return <InstituteCoordinators/>
            case "ApplicationsModeration":
                return <ApplicationsModeration/>
            case "BookingRequests":
                return <BookingRequests/>
            case "Information":
                return <Information/>
            default:
                return null;
        }
    };

    const handleSectionClick = (page: Nullable<PageType>) => {
        setActiveSection(page);
    };

    return (
        <div style={{display: 'flex', gap: '15px', flexDirection: "row"}}>
            <Menu
                activePage={activeSection}
                setActivePage={handleSectionClick}
                // defaultCollapsed={false}
            />

            <PageContainer pageType={activeSection}>
                {getCurrentPage()}
            </PageContainer>
        </div>
    );
};