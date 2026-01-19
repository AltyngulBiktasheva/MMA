import { FC } from "react";
import { FormField } from "../../../components/Form/FormField/FormField.tsx";
import { InputText, Textarea, InputNumber, Checkbox } from 'urfu-ui-kit-react';
import { FormFieldsGroup } from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";
import { useBookingRequestForm } from "../../../contexts/BookingRequestsFormContext.tsx";

export const FirstStep: FC = () => {
    const { firstStep, updateFirstStep } = useBookingRequestForm();

    const handleFullNameUpdate = (value: string) => {
        updateFirstStep({ fullName: value });
    };

    const handlePhoneNumberUpdate = (value: string) => {
        updateFirstStep({ phoneNumber: value });
    };

    const handleEmailUpdate = (value: string) => {
        updateFirstStep({ email: value });
    };

    const handleEventNameUpdate = (value: string) => {
        updateFirstStep({ eventName: value });
    };

    const handleReasonUpdate = (value: string) => {
        updateFirstStep({ reason: value });
    };

    const handleParticipantsCountUpdate = (value: number) => {
        updateFirstStep({ participantsCount: value });
    };

    const handleEventHostNameUpdate = (value: string) => {
        updateFirstStep({
            eventHost: {
                id: '',
                name: value
            }
        });
    };

    const handleTechEmployeeRequiredUpdate = (checked: boolean) => {
        updateFirstStep({ techEmployeeRequired: checked });
    };

    return (
        <>
            <FormField fieldName={'ФИО'}>
                <InputText
                    placeholder={'Введите ваше ФИО'}
                    value={firstStep.fullName || ''}
                    onChange={(e: any) => handleFullNameUpdate(e.target.value)}
                />
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Контактный телефон (обязательно)'}>
                    <InputText
                        placeholder={'Введите контактный телефон'}
                        value={firstStep.phoneNumber || ''}
                        onChange={(e: any) => handlePhoneNumberUpdate(e.target.value)}
                    />
                </FormField>

                <FormField fieldName={'Контактный email'}>
                    <InputText
                        placeholder={'Введите контактный email'}
                        value={firstStep.email || ''}
                        onChange={(e: any) => handleEmailUpdate(e.target.value)}
                    />
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Наименование мероприятия (обязательно)'}>
                <InputText
                    placeholder={'Введите имя мероприятия'}
                    value={firstStep.eventName || ''}
                    onChange={(e: any) => handleEventNameUpdate(e.target.value)}
                />
            </FormField>

            <FormField fieldName={'Обоснование (обязательно)'}>
                <Textarea
                    placeholder={'Введите обоснование для обращения (приказ, распоряжение или другое)'}
                    value={firstStep.reason || ''}
                    onChange={(e: any) => handleReasonUpdate(e.target.value)}
                />
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Количество участников (обязательно)'}>
                    <InputNumber
                        placeholder={'Введите количество участников мероприятия'}
                        value={firstStep.participantsCount || ''}
                        onChange={(value: any) => handleParticipantsCountUpdate(value.target.value)}
                    />
                </FormField>

                <FormField fieldName={'ФИО ведущего специалиста (обязательно)'}>
                    <InputText
                        placeholder={'Введите ФИО ведущего специалиста'}
                        value={firstStep.eventHost.name || ''}
                        onChange={(e: any) => handleEventHostNameUpdate(e.target.value)}
                    />
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Нужен технический специалист'} horizontal>
                <Checkbox
                    checked={firstStep.techEmployeeRequired}
                    onChange={(e: any) => handleTechEmployeeRequiredUpdate(e.target.checked)}
                />
            </FormField>
        </>
    );
};