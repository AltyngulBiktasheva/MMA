import {FC, useEffect, useState} from "react";
import {Button, Checkbox, InputNumber, Calendar, Select, InputText, Textarea} from "urfu-ui-kit-react";
import {Form} from "../../../components/Form/Form.tsx";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {FormFieldsGroup} from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";
import {
    FileDescriptorModel,
    RoomLayoutModel,
    RoomNetTypeModel,
    RoomStatusModel,
    RoomTypeModel
} from '../../../types/apiTypes.ts';
import {useAttachments, useRooms} from '../../../hooks/hooks.ts';
import {CurrentPage, SelectValue} from "../../../types/types.ts";
import {hasConditioning, roomLayout, roomNetType, roomStatus, roomType} from '../../../constants/enums.ts';

const owner = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'Owner1'
    },
    {
        value: 2,
        label: 'Owner2'
    }
];

interface AudienceRegistryCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AudienceRegistryCreateForm: FC<AudienceRegistryCreateFormProps> = ({setCurrentPage}) => {
    const [currentName, setCurrentName] = useState<string>('');
    const [currentDescription, setCurrentDescription] = useState<string | null>(null);
    const [currentRoomType, setCurrentRoomType] = useState<RoomTypeModel>('Unspecified');
    const [currentRoomTypeOption, setCurrentRoomTypeOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });
    const [currentRoomLayout, setCurrentRoomLayout] = useState<RoomLayoutModel>('Unspecified');
    const [currentRoomLayoutOption, setCurrentRoomLayoutOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });
    const [currentSeats, setCurrentSeats] = useState<number | string | null>(null);
    const [currentComputerSeats, setCurrentComputerSeats] = useState<number | string | null>(null);
    const [currentRoomNetType, setCurrentRoomNetType] = useState<RoomNetTypeModel>('Unspecified');
    const [currentRoomNetTypeOption, setCurrentRoomNetTypeOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });
    const [currentHasConditioning, setCurrentHasConditioning] = useState<boolean>(false);
    const [currentHasConditioningOption, setCurrentHasConditioningOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });
    const [currentOwner, setCurrentOwner] = useState<string | null>(null);
    const [currentRoomStatus, setCurrentRoomStatus] = useState<RoomStatusModel>('Unspecified');
    const [currentRoomStatusOption, setCurrentRoomStatusOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });
    const [currentComment, setCurrentComment] = useState<string | null>(null);
    const [currentFixDeadline, setCurrentFixDeadline] = useState<Date | null>(null);
    const [currentAllowBooking, setCurrentAllowBooking] = useState<boolean>(false);
    const [currentPdfRoomSchemeFile, setCurrentPdfRoomSchemeFile] = useState<FileDescriptorModel | null>(null);
    const [currentPhotoFile, setCurrentPhotoFile] = useState<FileDescriptorModel | null>(null);

    // const [owners, setOwners] = useState<Owner[]>([]);

    // const {
    //     getOwners,
    // } = useOwners();

    const {
        uploadAttachment,
    } = useAttachments();

    useEffect(() => {
        // const fetchOwners = async () => {
        //     const owners = await getOwners({});
        //     setOwners(owners);
        // };
        //
        // fetchOwners();

        return () => {};
    }, [
        // getOwners
    ]);

    const getCurrentFormTypeForSelect = () => {
        // return formType.find((type) => type.label === currentFormType);
    };

    const handleNameChange = (item: string) => {
        setCurrentName(item);
    }

    const handleDescriptionChange = (item: string) => {
        setCurrentDescription(item);
    }

    const handleRoomTypeChange = (item: SelectValue) => {
        setCurrentRoomTypeOption(item);
        switch (item.label) {
            case 'Не выбрано':
                setCurrentRoomType('Unspecified');
                break;
            case 'Мультимедийная':
                setCurrentRoomType('Multimedia');
                break;
            case 'Компьютерный класс':
                setCurrentRoomType('Computer');
                break;
            case 'Специализированная':
                setCurrentRoomType('Special');
                break;
            case 'Смешанная':
                setCurrentRoomType('Mixed');
                break;
        }
    }

    const handleRoomLayoutChange = (item: SelectValue) => {
        setCurrentRoomLayoutOption(item);
        switch (item.label) {
            case 'Не выбрано':
                setCurrentRoomLayout('Unspecified');
                break;
            case 'Плоская':
                setCurrentRoomLayout('Flat');
                break;
            case 'Амфитеатр':
                setCurrentRoomLayout('Amphitheater');
                break;
        }
    }

    const handleSeatsChange = (item: number | string | null) => {
        setCurrentSeats(item);
    }

    const handleComputerSeatsChange = (item: number | string | null) => {
        setCurrentComputerSeats(item);
    }

    const handlePdfRoomSchemeFileChange = () => {
        // setCurrentPdfRoomSchemeFile();
    }

    const handlePhotoFileChange = () => {
        // setCurrentPhotoFile();
    }

    const handleRoomNetTypeChange = (item: SelectValue) => {
        setCurrentRoomNetTypeOption(item);
        switch (item.label) {
            case 'Не выбрано':
                setCurrentRoomNetType('Unspecified');
                break;
            case 'Проводная':
                setCurrentRoomNetType('Wired');
                break;
            case 'Беспроводная':
                setCurrentRoomNetType('Wireless');
                break;
            case 'Проводная и беспроводная':
                setCurrentRoomNetType('WiredAndWireless');
                break;
        }
    }

    const handleHasConditioningChange = (item: SelectValue) => {
        setCurrentHasConditioningOption(item);
        switch (item.label) {
            case 'Есть кондиционер':
                setCurrentHasConditioning(true);
                break;
            default:
                setCurrentHasConditioning(false);
                break;
        }
    }

    const handleOwnerChange = (item: string) => {
        setCurrentOwner(item);
    }

    const handleRoomStatusChange = (item: SelectValue) => {
        setCurrentRoomStatusOption(item);
        switch (item.label) {
            case 'Не выбрано':
                setCurrentRoomStatus('Unspecified');
                break;
            case 'Готова':
                setCurrentRoomStatus('Ready');
                break;
            case 'Частично готова':
                setCurrentRoomStatus('PartiallyReady');
                break;
            case 'Ничего не работает':
                setCurrentRoomStatus('Malfunction');
                break;
        }
    }

    const handleCommentChange = (item: string) => {
        setCurrentComment(item);
    }

    const handleFixDeadlineChange = (item: Date) => {
        setCurrentFixDeadline(item);
    }

    const handleAllowBookingChange = () => {
        setCurrentAllowBooking(!currentAllowBooking);
    }

    const {
        createRoom,
    } = useRooms();

    const handleSaveButtonClick = async () => {
        await createRoom({
            name: currentName,
            description: currentDescription,
            type: currentRoomType,
            layout: currentRoomLayout,
            seats: currentSeats,
            computerSeats: currentComputerSeats,
            pdfRoomSchemeFile: currentPdfRoomSchemeFile,
            photoFile: currentPhotoFile,
            netType: currentRoomNetType,
            hasConditioning: currentHasConditioning,
            owner: currentOwner,
            roomStatus: currentRoomStatus,
            comment: currentComment,
            fixDeadline: currentFixDeadline?.toISOString(),
            allowBooking: currentAllowBooking,
        });
    }

    return (
        <Form formHeader={'Создание аудитории'} path={['Реестр аудиторий']} onSave={handleSaveButtonClick} setCurrentPage={setCurrentPage}>
            <FormField fieldName={'Название аудитории (обязательно)'}>
                <InputText placeholder={'Введите название аудитории'} value={currentName} onChange={(v: any) => handleNameChange(v.target.value)}/>
            </FormField>

            <FormField fieldName={'Краткое описание'}>
                <InputText placeholder={'Кратко опишите аудиторию'} value={currentDescription} onChange={(v: any) => handleDescriptionChange(v.target.value)}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Тип аудитории'}>
                    <Select options={roomType} placeholder={'Выберите тип аудитории'} value={currentRoomTypeOption} onChange={handleRoomTypeChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Планировка'}>
                    <Select options={roomLayout} placeholder={'Выберите планировку аудитории'} value={currentRoomLayoutOption} onChange={handleRoomLayoutChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormFieldsGroup>
                <FormField fieldName={'Вместимость'}>
                    <InputNumber id={'seats'} placeholder={'Укажите количество мест'} onChange={(e: any) => handleSeatsChange(e.target.value)} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Вместимость с ПК'}>
                    <InputNumber id={'computerSeats'} placeholder={'Укажите количество мест с ПК'} onChange={(e: any) => handleComputerSeatsChange(e.target.value)} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormFieldsGroup>
                <FormField fieldName={'Сеть'}>
                    <Select options={roomNetType} placeholder={'Выберите вид сети в аудитории'} value={currentRoomNetTypeOption} onChange={handleRoomNetTypeChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Кондиционер'}>
                    <Select options={hasConditioning} placeholder={'Есть ли кондиционер в аудитории'} value={currentHasConditioningOption} onChange={handleHasConditioningChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Владелец'}>
                <InputText placeholder={'Укажите лицо, владеющее аудиторией'} value={currentOwner} onChange={(v: any) => handleOwnerChange(v.target.value)}/>
            </FormField>

            <FormField fieldName={'Комментарий'}>
                <Textarea placeholder={'Добавьте дополнительную информацию'} onChange={(e: any) => handleCommentChange(e.target.value)}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Степень готовности'}>
                    <Select options={roomStatus} placeholder={'Выберите степень готовности аудитории'} value={currentRoomStatusOption} onChange={handleRoomStatusChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Крайний срок исправлений'}>
                    <Calendar placeholder={'Выберите крайний срок исправлений'} onChange={handleFixDeadlineChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Исключить из бронирования'} horizontal>
                <Checkbox checked={currentAllowBooking} onChange={handleAllowBookingChange}/>
            </FormField>

            <FormField fieldName={'Схема размещения мест (pdf)'} horizontal>
                <Button variant={'outline'} icon={'download'} onClick={() => {}}>Загрузить</Button>
            </FormField>

            <FormField fieldName={'Фото'} horizontal>
                <Button variant={'outline'} icon={'download'} onClick={() => {}}>Загрузить</Button>
            </FormField>
        </Form>
    )
}