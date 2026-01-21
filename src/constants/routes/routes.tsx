import { createBrowserRouter } from 'react-router-dom';
import { MainContainer } from '../../MainContainer/MainContainer';
import { AudienceRegistry } from '../../pages/AudienceRegistry/AudienceRegistry';
import { EquipmentRegistry } from '../../pages/EquipmentRegistry/EquipmentRegistry';
import { AdministrationOperatorDepartment } from '../../pages/AdministrationOperatorDepartment/AdministrationOperatorDepartment';
import { EquipmentType } from '../../pages/EquipmentType/EquipmentType';
import { EquipmentModel } from '../../pages/EquipmentModel/EquipmentModel';
import { Schedule } from '../../pages/Schedule/Schedule';
import { InstituteCoordinators } from '../../pages/InstituteCoordinators/InstituteCoordinators';
import { ApplicationsModeration } from '../../pages/ApplicationsModeration/ApplicationsModeration';
import { Information } from '../../pages/Information/Information';
import { BookingRequests } from '../../pages/BookingRequests/BookingRequests';
import { AppRoutes } from './enums';

export const router = createBrowserRouter([
    {
        path: AppRoutes.HOME,
        element: <MainContainer />,
        children: [
            {
                index: true,
                element: <AudienceRegistry />,
            },
            {
                path: 'audience-registry/*',
                element: <AudienceRegistry />,
            },
            {
                path: 'equipment-registry/*',
                element: <EquipmentRegistry />,
            },
            {
                path: 'administration-operator-department/*',
                element: <AdministrationOperatorDepartment />,
            },
            {
                path: 'equipment-type/*',
                element: <EquipmentType />,
            },
            {
                path: 'equipment-model/*',
                element: <EquipmentModel />,
            },
            {
                path: 'schedule',
                element: <Schedule />,
            },
            {
                path: 'institute-coordinators/*',
                element: <InstituteCoordinators />,
            },
            {
                path: 'applications-moderation',
                element: <ApplicationsModeration />,
            },
            {
                path: 'booking-requests/*',
                element: <BookingRequests />,
            },
            {
                path: 'information',
                element: <Information />,
            },
        ],
    },
]);