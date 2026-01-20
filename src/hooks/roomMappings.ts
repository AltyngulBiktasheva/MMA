import {useState} from "react";
import {Nullable} from "../types/types.ts";

export interface RoomMapping {
    [roomId: string]: string; // roomId -> название аудитории
}

export const useRoomMappings = () => {
    const [roomMappings, set] = useState<Nullable<RoomMapping>>(null);

    const setRoomMappings = (id: number | string, name: string) => {
        set((prevState) => ({...prevState, [id]: name}));
    }

    const resetRoomMappings = () => {
        set(null);
    }

    return {roomMappings, setRoomMappings, resetRoomMappings};
}