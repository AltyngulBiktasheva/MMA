import {BookingStatus} from "../../types/apiTypes.ts";
import {FC, ReactNode} from "react";

interface StatusProps {message: string}

const ApprovedStatus: FC<StatusProps> = ({message}) => {
    return <div className="u-status u-status-large u-status-success">{message}</div>
}

const InWorkStatus: FC<StatusProps> = ({message}) => {
    return <div className="u-status u-status-large u-status-warning">{message}</div>
}

const DeniedStatus: FC<StatusProps> = ({message}) => {
    return <div className="u-status u-status-large u-status-danger">{message}</div>
}

export const getStatus = (status: BookingStatus) : ReactNode => {
    switch (status) {
        case 'New': return <InWorkStatus message={'Новая'}/>
        case 'SentForApprovalInEdms': return <InWorkStatus message={'На согласовании в СЭД'}/>
        case 'RejectedInEdms': return <DeniedStatus message={'Отклонено в СЭД'}/>
        case 'ApprovedInEdms': return <InWorkStatus message={'Согласовано в СЭД'}/>
        case 'SentForModeration': return <InWorkStatus message={'На модерации'}/>
        case 'RejectedByModerator': return <InWorkStatus message={'Отклонена'}/>
        case 'ApprovedByModerator': return <ApprovedStatus message={'Подтверждена'}/>
        case 'EventFinished': return <DeniedStatus message={'Мероприятие завершено'}/>
        case 'Error': return <DeniedStatus message={'Ошибка'}/>
    }
}