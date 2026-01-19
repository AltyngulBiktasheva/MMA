import {FC, useState} from "react";
import { Form } from "../../../components/Form/Form.tsx";
import { FirstStep } from "./FirstStep.tsx";
import { SecondStep } from "./SecondStep.tsx";
import { ThirdStep } from "./ThirdStep.tsx";
import { CurrentPage } from "../../../types/types.ts";
import {useBookingRequestForm} from "../../../contexts/BookingRequestsFormContext.tsx";

interface BookingRequestsCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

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

export const BookingRequestsCreateForm: FC<BookingRequestsCreateFormProps> = ({ setCurrentPage }) => {
    const {onSaveClick} = useBookingRequestForm();
    const [step, setStep] = useState<number>(1);
    const lastStep = 3;

    return (
        <Form
            formHeader={'Создание заявки на бронирование'}
            path={['Заявки на бронирование']}
            step={step}
            setStep={setStep}
            lastStep={lastStep}
            setCurrentPage={setCurrentPage}
            onSave={onSaveClick}
        >
            <BookingRequestsCreateFormContent step={step} />
            {step === 1 && <FirstStep />}
            {step === 2 && <SecondStep />}
            {step === 3 && <ThirdStep />}
        </Form>
    );
};