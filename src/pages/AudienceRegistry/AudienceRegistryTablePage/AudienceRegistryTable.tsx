import {FC, JSX, useEffect, useState} from "react";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {Table} from "../../../components/Table/Table";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {AUDIENCE_REGISTRY_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders";
import {EquipmentTypesResponseModel, RoomsResponseModel} from '../../../types/apiTypes.ts';
import {useEquipmentTypes, useRooms} from '../../../hooks/hooks.ts';

type RoomTableProps = {
    rooms: RoomsResponseModel | null;
}

const headers = AUDIENCE_REGISTRY_TABLE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const AudienceRegistryTable: ({rooms}: RoomTableProps) => JSX.Element = ({ rooms }: RoomTableProps) => {
    return (
        <Table headers={headers}>
            {
                rooms?.rooms.map((room, index) => {
                    return (
                        <TableRow>
                            <TableColumn className={'num'} content={index + 1} sticky/>
                            <TableColumn className={'width250'} content={room.name} sticky/>
                            <TableColumn className={'short_description'} content={room.description}/>
                            <TableColumn className={'width150'} content={room.parameters.netType}/>
                            <TableColumn className={'width150'} content={room.id}/>
                            <TableColumn className={'operator'} content={room.id}/>
                            <TableColumn className={'width150'} content={room.fixInfo.status}/>
                        </TableRow>
                    )
                })
            }
        </Table>
    )
}