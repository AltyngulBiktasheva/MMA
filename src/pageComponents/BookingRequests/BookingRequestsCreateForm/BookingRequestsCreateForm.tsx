import {FC, useEffect, useState} from "react";
import { Form } from "../../../components/Form/Form.tsx";
import { FirstStep } from "./FirstStep.tsx";
import { SecondStep } from "./SecondStep.tsx";
import { ThirdStep } from "./ThirdStep.tsx";
import {useBookingRequestForm} from "../../../contexts/BookingRequestsFormContext.tsx";
import {BookingRequestModel, ScientificRoomEventCoordinatorModel} from "../../../types/apiTypes.ts";

const BookingRequestsCreateFormContent: FC<{ step: number }> = ({ step }) => {
    const getStepHeader = () => {
        switch (step) {
            case 1: return `Шаг ${step}. Форма заявки`;
            case 2: return `Шаг ${step}. Мероприятия`;
            case 3: return `Шаг ${step}. Аудитории`;
            default: return `Шаг ${step}. Вас здесь быть не должно`;
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
            <h4 className={'clr-blue-main'}>{getStepHeader()}</h4>
            <h4 className={'clr-blue-60'}>Пройдено шагов {step}/{3}</h4>
        </div>
    );
};

interface Props {
    editPage?: boolean;
    currentBookingRequest?: BookingRequestModel;
}

export const BookingRequestsCreateForm: FC<Props> = ({editPage, currentBookingRequest}) => {
    const {onSaveClick, updateFirstStep, updateSecondStep, updateThirdStep} = useBookingRequestForm();
    const [step, setStep] = useState<number>(1);
    const lastStep = 3;

    useEffect(() => {
        if (currentBookingRequest) {
            updateFirstStep({
                fullName: currentBookingRequest.creator.fullName,
                phoneNumber: currentBookingRequest.creator.phoneNumber,
                email: currentBookingRequest.creator.email,
                eventName: currentBookingRequest.eventName,
                reason: currentBookingRequest.reason,
                participantsCount: currentBookingRequest.participantsCount,
                techEmployeeRequired: currentBookingRequest.techEmployeeRequired,
                eventHost: {id: currentBookingRequest.eventHost.id, name: currentBookingRequest.eventHost.name}
            });

            const roomEventCoordinator = currentBookingRequest.roomEventCoordinator;

            if (roomEventCoordinator.$type === 'ScientificRoomEventCoordinatorModel') {
                const scientificRoomEventCoordinator = roomEventCoordinator as ScientificRoomEventCoordinatorModel;
                console.log(scientificRoomEventCoordinator)
                updateSecondStep({
                    roomEventCoordinator: {
                        $type: currentBookingRequest.roomEventCoordinator.$type,
                        coordinatorId: scientificRoomEventCoordinator.coordinatorId,
                        coordinatorDepartmentId: scientificRoomEventCoordinator.coordinatorDepartmentId,
                    }
                })
            } else {
                updateSecondStep({
                    roomEventCoordinator: {
                        $type: currentBookingRequest.roomEventCoordinator.$type
                    }
                })
            }

            updateThirdStep({
                bookingSchedule: currentBookingRequest.bookingSchedule,
            })
        }
    }, [currentBookingRequest]);

    return (
        <Form
            formHeader={`${editPage ? 'Редактирование' : 'Добавление'} заявки на бронирование`}
            path={['Заявки на бронирование']}
            step={step}
            setStep={setStep}
            lastStep={lastStep}
            onSave={onSaveClick}
        >
            <BookingRequestsCreateFormContent step={step} />
            {step === 1 && <FirstStep />}
            {step === 2 && <SecondStep />}
            {step === 3 && <ThirdStep />}
        </Form>
    );
};