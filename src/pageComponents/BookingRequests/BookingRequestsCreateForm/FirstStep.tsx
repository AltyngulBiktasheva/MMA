import {FC} from "react";
import {useDispatch, useSelector} from 'react-redux';
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {InputText, Textarea, InputNumber, Checkbox} from 'urfu-ui-kit-react';
import {FormFieldsGroup} from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";
import {RootState} from '../../../store/rootReducer.ts';
import {
    changeEmailHandler, changeEventHostFullNameHandler,
    changeEventNameHandler,
    changeFullNameHandler, changeParticipantsCountHandler,
    changePhoneNumberHandler, changeReasonHandler, changeTechEmployeeRequiredHandler
} from '../../../store/actions.ts';

export const FirstStep: FC = () => {
    const dispatch = useDispatch();
    const currentFullName = useSelector((state: RootState) => state.bookingForm.fullName);
    const currentPhoneNumber = useSelector((state: RootState) => state.bookingForm.phoneNumber);
    const currentEmail = useSelector((state: RootState) => state.bookingForm.email);
    const currentEventName = useSelector((state: RootState) => state.bookingForm.eventName);
    const currentReason = useSelector((state: RootState) => state.bookingForm.reason);
    const currentParticipantsCount = useSelector((state: RootState) => state.bookingForm.participantsCount);
    const currentEventHostFullName = useSelector((state: RootState) => state.bookingForm.eventHostFullName);
    const currentTechEmployeeRequired = useSelector((state: RootState) => state.bookingForm.techEmployeeRequired);

    const handleFullNameUpdate = (item: string) => {
        dispatch(changeFullNameHandler(item));
    };
    const handlePhoneNumberUpdate = (item: string) => {
        dispatch(changePhoneNumberHandler(item));
    };
    const handleEmailUpdate = (item: string) => {
        dispatch(changeEmailHandler(item));
    };
    const handleEventNameUpdate = (item: string) => {
        dispatch(changeEventNameHandler(item));
    };
    const handleReasonUpdate = (item: string) => {
        dispatch(changeReasonHandler(item));
    };
    const handleParticipantsCountUpdate = (item: number) => {
        dispatch(changeParticipantsCountHandler(item));
    };
    const handleEventHostFullNameUpdate = (item: string) => {
        dispatch(changeEventHostFullNameHandler(item));
    };
    const handleTechEmployeeRequiredUpdate = () => {
        dispatch(changeTechEmployeeRequiredHandler(!(currentTechEmployeeRequired ?? false)));
    };

    return (
        <>
            <FormField fieldName={'ФИО'}>
                <InputText placeholder={'Введите ваше ФИО'} value={currentFullName} onChange={(v: any) => handleFullNameUpdate(v.target.value)}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Контактный телефон (обязательно)'}>
                    <InputText placeholder={'Введите контактный телефон'} value={currentPhoneNumber} onChange={(v: any) => handlePhoneNumberUpdate(v.target.value)}/>
                </FormField>

                <FormField fieldName={'Контактный email'}>
                    <InputText placeholder={'Введите контактный email'} value={currentEmail} onChange={(v: any) => handleEmailUpdate(v.target.value)}/>
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Наименование мероприятия (обязательно)'}>
                <InputText placeholder={'Введите имя мероприятия'} value={currentEventName} onChange={(v: any) => handleEventNameUpdate(v.target.value)}/>
            </FormField>

            <FormField fieldName={'Обоснование (обязательно)'}>
                <Textarea placeholder={'Введите обоснование для обращения (приказ, распоряжение или другое)'} value={currentReason} onChange={(v: any) => handleReasonUpdate(v.target.value)}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Количество участников (обязательно)'}>
                    <InputNumber placeholder={'Введите количество участников мероприятия'} value={currentParticipantsCount} onChange={(v: any) => handleParticipantsCountUpdate(v.target.value)}/>
                </FormField>

                <FormField fieldName={'ФИО ведущего специалиста (обязательно)'}>
                    <InputText placeholder={'Введите ФИО ведущего специалиста'} value={currentEventHostFullName} onChange={(v: any) => handleEventHostFullNameUpdate(v.target.value)}/>
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Нужен технический специалист'} horizontal>
                <Checkbox checked={currentTechEmployeeRequired ?? false} onChange={handleTechEmployeeRequiredUpdate}/>
            </FormField>
        </>
    )
};
