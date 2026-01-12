import {FC, JSX, useEffect, useState} from "react";
import {Button, Checkbox, InputNumber, Calendar, Select, InputText} from "urfu-ui-kit-react";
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
import {CurrentPage} from "../../../types/types.ts";

const audienceType = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'AudienceType1'
    },
    {
        value: 2,
        label: 'AudienceType2'
    },
    {
        value: 3,
        label: 'AudienceType3'
    }
];
const audiencePlanning = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'AudiencePlanning1'
    },
    {
        value: 2,
        label: 'AudiencePlanning2'
    },
    {
        value: 3,
        label: 'AudiencePlanning3'
    }
];
const network = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'Проводная'
    },
    {
        value: 2,
        label: 'Беспроводная'
    },
    {
        value: 3,
        label: 'Проводная и беспроводная'
    },
];
const conditioner = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'Есть кондиционер'
    },
    {
        value: 2,
        label: 'Нет кондиционера'
    }
];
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
const readyState = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'Готов'
    },
    {
        value: 2,
        label: 'Не готов'
    }
];

interface AudienceRegistryCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AudienceRegistryCreateForm: FC<AudienceRegistryCreateFormProps> = ({setCurrentPage}) => {
    const [currentName, setCurrentName] = useState<string>('');
    const [currentDescription, setCurrentDescription] = useState<string | null>(null);
    const [currentRoomType, setCurrentRoomType] = useState<RoomTypeModel>('Unspecified');
    const [currentRoomLayout, setCurrentRoomLayout] = useState<RoomLayoutModel>('Unspecified');
    const [currentSeats, setCurrentSeats] = useState<number | string | null>(null);
    const [currentComputerSeats, setCurrentComputerSeats] = useState<number | string | null>(null);
    const [currentPdfRoomSchemeFile, setCurrentPdfRoomSchemeFile] = useState<FileDescriptorModel | null>(null);
    const [currentPhotoFile, setCurrentPhotoFile] = useState<FileDescriptorModel | null>(null);
    const [currentRoomNetType, setCurrentRoomNetType] = useState<RoomNetTypeModel>('Unspecified');
    const [currentHasConditioning, setCurrentHasConditioning] = useState<boolean>(false);
    const [currentOwner, setCurrentOwner] = useState<string | null>(null);
    const [currentRoomStatus, setCurrentRoomStatus] = useState<RoomStatusModel>('Unspecified');
    const [currentComment, setCurrentComment] = useState<string | null>(null);
    const [currentFixDeadline, setCurrentFixDeadline] = useState<string | null>(null);
    const [currentAllowBooking, setCurrentAllowBooking] = useState<boolean>(false);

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

    const handleRoomTypeChange = () => {
        // setCurrentRoomType();
    }

    const handleRoomLayoutChange = () => {
        // setCurrentRoomLayout();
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

    const handleRoomNetTypeChange = (item: { value: number, label: string }) => {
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

    const handleHasConditioningChange = (item: { value: number, label: string }) => {
        setCurrentHasConditioning(item.label === 'Есть кондиционер');
    }

    const handleOwnerChange = (item: string) => {
        setCurrentOwner(item);
    }

    const handleRoomStatusChange = (item: { value: number, label: string }) => {
        switch (item.label) {
            case 'Не выбрано':
                setCurrentRoomStatus('Unspecified');
                break;
            case 'Готов':
                setCurrentRoomStatus('Ready');
                break;
            case 'Не готов':
                setCurrentRoomStatus('Malfunction');
                break;
        }
    }

    const handleCommentChange = (item: string) => {
        setCurrentComment(item);
    }

    const handleFixDeadlineChange = (item: string) => {
        setCurrentFixDeadline(item);
    }

    const handleAllowBookingChange = (item: boolean) => {
        setCurrentAllowBooking(item);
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
            fixDeadline: currentFixDeadline,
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
                    <Select options={audienceType} placeholder={'Выберите тип аудитории'} onValueChange={handleRoomTypeChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Планировка'}>
                    <Select options={audiencePlanning} placeholder={'Выберите планировку аудитории'} onValueChange={handleRoomLayoutChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormFieldsGroup>
                <FormField fieldName={'Вместимость'}>
                    <InputNumber placeholder={'Укажите количество мест'} onValueChange={handleSeatsChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Вместимость с ПК'}>
                    <InputNumber placeholder={'Укажите количество мест с ПК'} onValueChange={handleComputerSeatsChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormFieldsGroup>
                <FormField fieldName={'Сеть'}>
                    <Select options={network} placeholder={'Выберите вид сети в аудитории'} onValueChange={handleRoomNetTypeChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Кондиционер'}>
                    <Select options={conditioner} placeholder={'Есть ли кондиционер в аудитории'} onValueChange={handleHasConditioningChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Владелец'}>
                <Select options={owner} placeholder={'Выберите лицо, владеющее аудиторией'} onValueChange={handleOwnerChange}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Степень готовности'}>
                    <Select options={readyState} placeholder={'Выберите степень готовности аудитории'} onValueChange={handleRoomStatusChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Крайний срок исправлений'}>
                    <Calendar placeholder={'Выберите крайний срок исправлений'} onValueChange={handleFixDeadlineChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Исключить из бронирования'} horizontal>
                <Checkbox/>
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