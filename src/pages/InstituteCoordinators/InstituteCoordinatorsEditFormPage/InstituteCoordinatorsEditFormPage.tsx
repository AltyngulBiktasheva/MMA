import {FC} from "react";
import {
    InstituteCoordinatorsCreateForm
} from "../../../pageComponents/InstituteCoordinatorsCreateForm/InstituteCoordinatorsCreateForm.tsx";
import {useAppContext} from "../../../contexts/AppContext.tsx";

export const InstituteCoordinatorsEditFormPage: FC = () => {
    const {instituteCoordinators} = useAppContext();
    const {currentInstituteCoordinator} = instituteCoordinators;

    if (!currentInstituteCoordinator.data) return <InstituteCoordinatorsCreateForm />;

    return <InstituteCoordinatorsCreateForm editPage currentInstituteCoordinator={currentInstituteCoordinator.data}/>;
}