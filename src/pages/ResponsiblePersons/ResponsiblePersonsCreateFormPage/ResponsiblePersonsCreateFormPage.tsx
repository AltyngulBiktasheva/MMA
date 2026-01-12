import {FC} from "react";
import {
    ResponsiblePersonsCreateForm
} from "../../../pageComponents/ResponsiblePersonsCreateForm/ResponsiblePersonsCreateForm.tsx";
import {CurrentPage} from "../../../types/types.ts";

interface ResponsiblePersonsCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const ResponsiblePersonsCreateFormPage: FC<ResponsiblePersonsCreateFormProps> = ({setCurrentPage}) => {
    return <ResponsiblePersonsCreateForm setCurrentPage={setCurrentPage}/>;
}