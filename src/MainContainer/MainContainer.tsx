import {FC, useEffect} from 'react';
import {Outlet, useLocation} from 'react-router-dom';
import {PageContainer} from "../pages/PageContainer/PageContainer";
import {Menu} from "../components/Menu/Menu.tsx";
import {PageType} from "../pages/pageType.ts";
import {AppRoutes} from "../constants/routes/enums.ts";
import {useAppContext} from "../contexts/AppContext.tsx";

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
    const {
        rooms,
        equipmentTypes,
        equipments,
        instituteCoordinators,
        equipmentSchemas,
        bookingRequests,
        operatorDepartments,
        resetAllData,
        clearAllFilters,
    } = useAppContext();

    const defaultProps = {
        page: 1,
        pageSize: 100,
        filter: null
    }

    useEffect(() => {
        rooms.fetchRooms(defaultProps);
        equipmentTypes.fetchEquipmentTypes(defaultProps);
        equipments.fetchEquipments(defaultProps);
        instituteCoordinators.fetchInstituteCoordinators(defaultProps);
        equipmentSchemas.fetchEquipmentSchemas(defaultProps);
        bookingRequests.fetchBookingRequests(defaultProps);
        operatorDepartments.fetchOperatorDepartments(defaultProps);

        return () => {
            resetAllData();
            clearAllFilters();
        }
    }, []);

    const location = useLocation();
    const activeSection = pathToPageType[location.pathname] || 'AudienceRegistry';

    return (
        <div style={{display: 'flex', gap: '15px', flexDirection: "row"}}>
            <Menu activePage={activeSection}/>
            <PageContainer>
                <Outlet/>
            </PageContainer>
        </div>
    );
};