import {FC, useState} from "react";
import { v4 as uuidv4 } from 'uuid';
import {Button, Checkbox, InputNumber, Calendar, Select, InputText, Textarea} from "urfu-ui-kit-react";
import {Form} from "../../../components/Form/Form.tsx";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {FormFieldsGroup} from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";
import {
    FileDescriptorModel,
    RoomLayoutModel, RoomModel,
    RoomNetTypeModel,
    RoomStatusModel,
    RoomTypeModel
} from '../../../types/apiTypes.ts';
import {useRooms} from '../../../store/hooks.ts';
import {useAttachments} from '../../../hooks/hooks.ts';
import {Nullable, SelectValue} from "../../../types/types.ts";
import {hasConditioning, roomLayout, roomNetType, roomStatus, roomType} from '../../../constants/enums.ts';
import {useNavigate} from "react-router-dom";
import {AppRoutes} from "../../../constants/routes/enums.ts";
import {mapRoomModelToFormType} from "./utils.ts";

export type FormType = {
    name: string;
    description: Nullable<string>;
    roomNumber: Nullable<string>;
    address: Nullable<string>;
    roomType: Nullable<SelectValue>;
    roomLayout: Nullable<SelectValue>;
    seats: Nullable<number>;
    computerSeats: Nullable<number>;
    netType: Nullable<SelectValue>;
    hasConditioning: Nullable<SelectValue>;
    owner: Nullable<string>;
    roomStatus: Nullable<SelectValue>;
    comment: Nullable<string>;
    fixDeadline: Nullable<string>;
    allowBooking: boolean;
    pdfRoomSchemeFile: Nullable<FileDescriptorModel>;
    photoFile: Nullable<FileDescriptorModel>;
}

type FormKey = keyof FormType;

const defaultForm: FormType = {
    name: '',
    description: null,
    roomNumber: null,
    address: null,
    roomType: null,
    roomLayout: null,
    seats: null,
    computerSeats: null,
    netType: null,
    hasConditioning: null,
    owner: null,
    roomStatus: null,
    comment: null,
    fixDeadline: null,
    allowBooking: false,
    pdfRoomSchemeFile: null,
    photoFile: null,
}

interface Props {
    editPage?: boolean;
    currentRoom?: Nullable<RoomModel>;
}

export const AudienceRegistryCreateForm: FC<Props> = ({editPage, currentRoom}) => {
    console.log(editPage, currentRoom);
    const navigate = useNavigate();

    const currentRoomForm = mapRoomModelToFormType(currentRoom || null);
    const [formState, setFormState] = useState<FormType>(editPage ? currentRoomForm || defaultForm : defaultForm);

    const [, setPngFile] = useState<Nullable<File>>(null);
    const [, setPdfFile] = useState<Nullable<File>>(null);

    const { createRoom } = useRooms();
    const {
        //uploadAttachment
    } = useAttachments();

    const handleFormChange = (key: FormKey, value: Nullable<string | number | boolean | SelectValue | SelectValue[] | FileDescriptorModel>) => {
        setFormState((prevState) => ({...prevState, [key]: value}));
    }

    const handleFormSave = async () => {
        // Валидация
        if (!formState.name) {
            alert('Пожалуйста, заполните название аудитории');
            return;
        }

        if (formState.seats === null || formState.computerSeats === null) {
            alert('Пожалуйста, заполните вместимость и вместимость с ПК');
            return;
        }

        if (formState.roomNumber === null || formState.address === null) {
            alert('Пожалуйста, заполните номер и адрес аудитории');
            return;
        }

        // try {
        //     const fileId = crypto.randomUUID();
        //     await uploadAttachment(fileId, file.name, 1, file);
        //     handleFormChange(fileType, {
        //         fileName: file.name,
        //         location: {
        //             id: fileId,
        //             bucket: file.webkitRelativePath,
        //         }
        //     });
        //     alert('Файл успешно загружен');
        // } catch (error) {
        //     console.error('Ошибка при загрузке файла:', error);
        //     alert('Ошибка при загрузке файла');
        // }

        try {
            // Преобразуем SelectValue в нужные типы
            const roomTypeValue = formState.roomType?.value as RoomTypeModel || 'Unspecified';
            const roomLayoutValue = formState.roomLayout?.value as RoomLayoutModel || 'Unspecified';
            const netTypeValue = formState.netType?.value as RoomNetTypeModel || 'Unspecified';
            const roomStatusValue = formState.roomStatus?.value as RoomStatusModel || 'Unspecified';
            const hasConditioningValue = formState.hasConditioning?.value === 'True';


            await createRoom({
                name: formState.name,
                description: formState.description,
                roomNumber: formState.roomNumber,
                address: formState.address,
                type: roomTypeValue,
                layout: roomLayoutValue,
                seats: +formState.seats,
                computerSeats: +formState.computerSeats,
                pdfRoomSchemeFile: formState.pdfRoomSchemeFile,
                photoFile: formState.photoFile,
                netType: netTypeValue,
                hasConditioning: hasConditioningValue,
                owner: formState.owner,
                roomStatus: roomStatusValue,
                comment: formState.comment,
                fixDeadline: formState.fixDeadline,
                allowBooking: !formState.allowBooking,
            });

            // Сброс формы после успешного сохранения
            setFormState(editPage ? currentRoomForm || defaultForm : defaultForm);
            navigate(AppRoutes.AUDIENCE_REGISTRY);
            console.log('SUCCESS');
            console.log({
                name: formState.name,
                description: formState.description,
                type: roomTypeValue,
                layout: roomLayoutValue,
                seats: formState.seats,
                computerSeats: formState.computerSeats,
                pdfRoomSchemeFile: formState.pdfRoomSchemeFile,
                photoFile: formState.photoFile,
                netType: netTypeValue,
                hasConditioning: hasConditioningValue,
                owner: formState.owner,
                roomStatus: roomStatusValue,
                comment: formState.comment,
                fixDeadline: formState.fixDeadline,
                allowBooking: !formState.allowBooking,
            })

        } catch (error) {
            console.error('Ошибка при создании аудитории:', error);
        }
    }

    const handleFormClear = () => {
        setFormState(editPage ? currentRoomForm || defaultForm : defaultForm);
    }

    const handleFileUpload = async (fileType: 'pdfRoomSchemeFile' | 'photoFile') => {
        // Создаем input для выбора файла
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = fileType === 'pdfRoomSchemeFile' ? '.pdf' : 'image/*';

        input.onchange = async (e: Event) => {
            const target = e.target as HTMLInputElement;
            const file = target.files?.[0];

            if (!file) return;

            if (fileType === 'photoFile') {
                setPngFile(file);
            }

            if (fileType === 'pdfRoomSchemeFile') {
                setPdfFile(file);
            }

            const fileId = uuidv4();

            handleFormChange(fileType, {
                fileName: file.name,
                location: {
                    id: fileId,
                    bucket: file.webkitRelativePath,
                }
            });
        };

        input.click();
    };

    const getPlaceholder = (key: FormKey) => {
        switch (key) {
            case 'name': return 'Введите название аудитории';
            case 'description': return 'Кратко опишите аудиторию';
            case 'roomNumber': return 'Укажите номер аудитории';
            case 'address': return 'Укажите адрес аудитории';
            case 'roomType': return 'Выберите тип аудитории';
            case 'roomLayout': return 'Выберите планировку аудитории';
            case 'seats': return 'Укажите количество мест';
            case 'computerSeats': return 'Укажите количество мест с ПК';
            case 'netType': return 'Выберите вид сети в аудитории';
            case 'hasConditioning': return 'Есть ли кондиционер в аудитории';
            case 'owner': return 'Укажите лицо, владеющее аудиторией';
            case 'roomStatus': return 'Выберите степень готовности аудитории';
            case 'comment': return 'Добавьте дополнительную информацию';
            case 'fixDeadline': return 'Выберите крайний срок исправлений';
            default: return 'Выберите значение';
        }
    }

    return (
        <Form
            formHeader={'Создание аудитории'}
            path={['Реестр аудиторий']}
            onSave={handleFormSave}
            onClear={handleFormClear}
        >
            <FormField fieldName={'Название аудитории (обязательно)'}>
                <InputText
                    placeholder={getPlaceholder('name')}
                    value={formState.name}
                    onChange={(e: any) => handleFormChange('name', e.target.value)}
                />
            </FormField>

            <FormField fieldName={'Краткое описание'}>
                <InputText
                    placeholder={getPlaceholder('description')}
                    value={formState.description || ''}
                    onChange={(e: any) => handleFormChange('description', e.target.value)}
                />
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Номер аудитории (обязательно)'}>
                    <InputText
                        placeholder={getPlaceholder('roomNumber')}
                        value={formState.roomNumber}
                        onChange={(e: any) => handleFormChange('roomNumber', e.target.value)}
                        minWidth={'calc((100% - 32px) / 2)'}
                    />
                </FormField>

                <FormField fieldName={'Адрес (обязательно)'}>
                    <InputText
                        placeholder={getPlaceholder('address')}
                        value={formState.address}
                        onChange={(e: any) => handleFormChange('address', e.target.value)}
                        minWidth={'calc((100% - 32px) / 2)'}
                    />
                </FormField>
            </FormFieldsGroup>

            <FormFieldsGroup>
                <FormField fieldName={'Тип аудитории'}>
                    <Select
                        options={roomType}
                        placeholder={getPlaceholder('roomType')}
                        value={formState.roomType}
                        onChange={(e: SelectValue) => handleFormChange('roomType', e)}
                        minWidth={'calc((100% - 32px) / 2)'}
                    />
                </FormField>

                <FormField fieldName={'Планировка'}>
                    <Select
                        options={roomLayout}
                        placeholder={getPlaceholder('roomLayout')}
                        value={formState.roomLayout}
                        onChange={(e: SelectValue) => handleFormChange('roomLayout', e)}
                        minWidth={'calc((100% - 32px) / 2)'}
                    />
                </FormField>
            </FormFieldsGroup>

            <FormFieldsGroup>
                <FormField fieldName={'Вместимость (обязательно)'}>
                    <InputNumber
                        id={'1'}
                        placeholder={getPlaceholder('seats')}
                        value={formState.seats}
                        onChange={(value: any) => handleFormChange('seats', value.target.value)}
                        minWidth={'calc((100% - 32px) / 2)'}
                    />
                </FormField>

                <FormField fieldName={'Вместимость с ПК (обязательно)'}>
                    <InputNumber
                        id={'2'}
                        placeholder={getPlaceholder('computerSeats')}
                        value={formState.computerSeats}
                        onChange={(value: any) => handleFormChange('computerSeats', value.target.value)}
                        minWidth={'calc((100% - 32px) / 2)'}
                    />
                </FormField>
            </FormFieldsGroup>

            <FormFieldsGroup>
                <FormField fieldName={'Сеть'}>
                    <Select
                        options={roomNetType}
                        placeholder={getPlaceholder('netType')}
                        value={formState.netType}
                        onChange={(e: SelectValue) => handleFormChange('netType', e)}
                        minWidth={'calc((100% - 32px) / 2)'}
                    />
                </FormField>

                <FormField fieldName={'Кондиционер'}>
                    <Select
                        options={hasConditioning}
                        placeholder={getPlaceholder('hasConditioning')}
                        value={formState.hasConditioning}
                        onChange={(e: SelectValue) => handleFormChange('hasConditioning', e)}
                        minWidth={'calc((100% - 32px) / 2)'}
                    />
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Владелец'}>
                <InputText
                    placeholder={getPlaceholder('owner')}
                    value={formState.owner || ''}
                    onChange={(e: any) => handleFormChange('owner', e.target.value)}
                />
            </FormField>

            <FormField fieldName={'Комментарий'}>
                <Textarea
                    placeholder={getPlaceholder('comment')}
                    value={formState.comment || ''}
                    onChange={(e: any) => handleFormChange('comment', e.target.value)}
                />
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Степень готовности'}>
                    <Select
                        options={roomStatus}
                        placeholder={getPlaceholder('roomStatus')}
                        value={formState.roomStatus}
                        onChange={(e: SelectValue) => handleFormChange('roomStatus', e)}
                        minWidth={'calc((100% - 32px) / 2)'}
                    />
                </FormField>

                <FormField fieldName={'Крайний срок исправлений'}>
                    <Calendar
                        placeholder={getPlaceholder('fixDeadline')}
                        onChange={(date: string) => handleFormChange('fixDeadline', date)}
                        selected={formState.fixDeadline}
                        minWidth={'calc((100% - 32px) / 2)'}
                    />
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Исключить из бронирования'} horizontal>
                <Checkbox
                    checked={formState.allowBooking}
                    onChange={(e: any) => handleFormChange('allowBooking', e.target.checked)}
                />
            </FormField>

            <FormField fieldName={'Схема размещения мест (pdf)'} horizontal>
                <Button
                    variant={'outline'}
                    icon={'download'}
                    onClick={() => handleFileUpload('pdfRoomSchemeFile')}
                >
                    Загрузить
                </Button>
                {formState.pdfRoomSchemeFile && (
                    <span style={{marginLeft: '10px'}}>Файл загружен</span>
                )}
            </FormField>

            <FormField fieldName={'Фото'} horizontal>
                <Button
                    variant={'outline'}
                    icon={!formState.photoFile && 'download'}
                    onClick={() => handleFileUpload('photoFile')}
                >
                    {formState.photoFile ? 'Файл загружен' : 'Загрузить'}
                </Button>
                {/*{formState.photoFile && (*/}
                {/*    <span style={{marginLeft: '10px'}}>Файл загружен</span>*/}
                {/*)}*/}
            </FormField>
        </Form>
    )
}