import { FC } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { PageContainer } from "../pages/PageContainer/PageContainer";
import { Menu } from "../components/Menu/Menu.tsx";
import {PageType} from "../pages/pageType.ts";
import {AppRoutes} from "../constants/routes/enums.ts";

const pathToPageType: Record<string, PageType> = {
    [AppRoutes.HOME]: 'AudienceRegistry',
    [AppRoutes.AUDIENCE_REGISTRY]: 'AudienceRegistry',
    [AppRoutes.EQUIPMENT_REGISTRY]: 'EquipmentRegistry',
    [AppRoutes.OPERATOR_DEPARTMENTS]: 'AdministrationOperatorDepartment',
    [AppRoutes.EQUIPMENT_TYPES]: 'EquipmentType',
    [AppRoutes.EQUIPMENT_MODELS]: 'EquipmentModel',
    [AppRoutes.SCHEDULE]: 'Schedule',
    [AppRoutes.INSTITUTE_COORDINATORS]: 'InstituteCoordinators',
    [AppRoutes.APPLICATIONS_MODERATION]: 'ApplicationsModeration',
    [AppRoutes.BOOKING_REQUESTS]: 'BookingRequests',
    [AppRoutes.INFORMATION]: 'Information',
};

export const MainContainer: FC = () => {
    const location = useLocation();
    const activeSection = pathToPageType[location.pathname] || 'AudienceRegistry';

    return (
        <div style={{ display: 'flex', gap: '15px', flexDirection: "row" }}>
            <Menu activePage={activeSection} />
            <PageContainer>
                <Outlet />
            </PageContainer>
        </div>
    );
};