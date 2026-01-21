import {
    AudienceRegistryCreateForm
} from "../../../pageComponents/AudienceRegistry/AudienceRegistryCreateForm/AudienceRegistryCreateForm";
import {FC} from "react";
import {useAppContext} from "../../../contexts/AppContext.tsx";

export const AudienceRegistryEditFormPage: FC = () => {
    const {rooms} = useAppContext();

    const {currentRoom} = rooms;

    return <AudienceRegistryCreateForm editPage currentRoom={currentRoom.data}/>
}