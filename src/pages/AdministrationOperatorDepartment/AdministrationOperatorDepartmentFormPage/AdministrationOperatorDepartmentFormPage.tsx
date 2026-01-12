import {FC} from "react";
import {
    AdministrationOperatorDepartmentCreateForm
} from "../../../pageComponents/AdministrationOperatorDepartmentCreateForm/AdministrationOperatorDepartmentCreateForm";
import {CurrentPage} from "../../../types/types.ts";

interface AdministrationOperatorDepartmentCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AdministrationOperatorDepartmentFormPage: FC<AdministrationOperatorDepartmentCreateFormProps> = ({setCurrentPage}) => {
    return <AdministrationOperatorDepartmentCreateForm setCurrentPage={setCurrentPage}/>
}