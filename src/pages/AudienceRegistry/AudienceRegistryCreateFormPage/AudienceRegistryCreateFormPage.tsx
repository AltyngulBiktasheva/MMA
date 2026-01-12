import {
    AudienceRegistryCreateForm
} from "../../../pageComponents/AudienceRegistry/AudienceRegistryCreateForm/AudienceRegistryCreateForm";
import {FC} from "react";
import {CurrentPage} from "../../../types/types.ts";

interface AudienceRegistryCreateFormPageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AudienceRegistryCreateFormPage: FC<AudienceRegistryCreateFormPageProps> = ({setCurrentPage}) => {
    return <AudienceRegistryCreateForm setCurrentPage={setCurrentPage}/>
}