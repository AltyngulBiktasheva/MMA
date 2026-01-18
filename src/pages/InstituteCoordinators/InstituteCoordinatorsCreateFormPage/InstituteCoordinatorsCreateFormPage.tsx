import {FC} from "react";
import {
    InstituteCoordinatorsCreateForm
} from "../../../pageComponents/InstituteCoordinatorsCreateForm/InstituteCoordinatorsCreateForm.tsx";
import {CurrentPage} from "../../../types/types.ts";

interface InstituteCoordinatorsCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const InstituteCoordinatorsCreateFormPage: FC<InstituteCoordinatorsCreateFormProps> = ({setCurrentPage}) => {
    return <InstituteCoordinatorsCreateForm setCurrentPage={setCurrentPage}/>;
}