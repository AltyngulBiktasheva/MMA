import {FC, useState} from "react";
import {Form} from "../../../components/Form/Form.tsx";
import {FirstStep} from "./FirstStep.tsx";
import {SecondStep} from "./SecondStep.tsx";
import {ThirdStep} from "./ThirdStep.tsx";
import {CurrentPage} from "../../../types/types.ts";

interface BookingRequestsCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const BookingRequestsCreateForm: FC<BookingRequestsCreateFormProps> = ({setCurrentPage}) => {
    const [step, setStep] = useState<number>(1);
    const lastStep = 3;

    const getCurrentStepForm = () => {
        switch (step) {
            case 1: {
                return <FirstStep></FirstStep>;
            }
            case 2: {
                return <SecondStep></SecondStep>;
            }
            case 3: {
                return <ThirdStep></ThirdStep>;
            }
        }
    };

    return (
        <Form
            formHeader={'Создание заявки на бронирование'}
            path={['Заявки на бронирование']}
            step={step}
            setStep={setStep}
            lastStep={lastStep}
            setCurrentPage={setCurrentPage}
        >
            <div style={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
                <h4 className={'clr-blue-main'}>Шаг {step}. Форма заявки</h4>
                <h4 className={'clr-blue-60'}>Пройдено шагов {step}/{lastStep}</h4>
            </div>

            {getCurrentStepForm()}
        </Form>
    );
};