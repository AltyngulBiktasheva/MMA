import {FC} from "react";
import {
    AdministrationOperatorDepartmentCreateForm
} from "../../../pageComponents/AdministrationOperatorDepartmentCreateForm/AdministrationOperatorDepartmentCreateForm";
import {useAppContext} from "../../../contexts/AppContext.tsx";

export const AdministrationOperatorDepartmentEditFormPage: FC = () => {
    const {operatorDepartments} = useAppContext();
    const {currentOperatorDepartment} = operatorDepartments;

    return (
        <AdministrationOperatorDepartmentCreateForm
            editPage
            currentOperatorDepartment={currentOperatorDepartment.data}
        />
    );
};
