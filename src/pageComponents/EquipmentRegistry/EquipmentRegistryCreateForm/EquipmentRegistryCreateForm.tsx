import {FC, JSX, useEffect, useState} from "react";
import {Form} from "../../../components/Form/Form.tsx";
import {Select, Textarea, InputText, InputNumber} from "urfu-ui-kit-react";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {FormFieldsGroup} from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";
import {useEquipments, useEquipmentSchemas, useEquipmentTypes, useRooms} from '../../../hooks/hooks.ts';
import {
    EquipmentSchemaModel,
    EquipmentStatus,
    EquipmentTypeModel,
    RoomModel
} from '../../../types/apiTypes.ts';
import {CurrentPage, SelectValue} from "../../../types/types.ts";
import {equipmentStatus} from '../../../constants/enums.ts';

type FormType = 1 | 2; //1 - one, 2 - many

const formType: SelectValue[] = [
    {
        label: 'Не выбрано',
        value: 0
    },
    {
        label: 'Одно оборудование',
        value: 1
    },
    {
        label: 'Несколько оборудований',
        value: 2
    }
];

interface EquipmentRegistryCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentRegistryCreateForm: FC<EquipmentRegistryCreateFormProps> = ({setCurrentPage}) => {
    const [currentFormType, setCurrentFormType] = useState<FormType | 0>(0);
    const [currentRoomId, setCurrentRoomId] = useState<number | string>('');
    const [currentRoomOption, setCurrentRoomOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });
    const [currentEquipmentTypeId, setCurrentEquipmentTypeId] = useState<number | string>('');
    const [currentEquipmentTypeOption, setCurrentEquipmentTypeOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });
    const [currentSchemaId, setCurrentSchemaId] = useState<number | string>('');
    const [currentEquipmentSchemaOption, setCurrentEquipmentSchemaOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });
    const [currentInventoryNumber, setCurrentInventoryNumber] = useState<string | null>(null);
    const [currentSerialNumber, setCurrentSerialNumber] = useState<string | null>(null);
    const [currentNetworkEquipmentIp, setCurrentNetworkEquipmentIp] = useState<string | null>(null);
    const [currentComment, setCurrentComment] = useState<string | null>(null);
    const [currentStatus, setCurrentStatus] = useState<EquipmentStatus | null>(null);
    const [currentStatusOption, setCurrentStatusOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });
    const [currentEquipmentCount, setCurrentEquipmentCount] = useState<number | string>('');

    const [rooms, setRooms] = useState<RoomModel[]>([]);
    const [equipmentTypes, setEquipmentTypes] = useState<EquipmentTypeModel[]>([]);
    const [equipmentSchemas, setEquipmentSchemas] = useState<EquipmentSchemaModel[]>([]);

    const isOneFormType = currentFormType === 1;
    const isManyFormType = currentFormType === 2;

    const {
        getRooms,
    } = useRooms();

    const {
        getEquipmentTypes,
    } = useEquipmentTypes();

    const {
        getEquipmentSchemas,
    } = useEquipmentSchemas();

    useEffect(() => {
        const fetchRooms = async () => {
            const rooms = await getRooms({
                page: 1,
                pageSize: 1000000,
                afterRoomId: 0,
                filter: null
            });

            setRooms(rooms.rooms);
        };
        const fetchEquipmentTypes = async () => {
            const equipmentTypes = await getEquipmentTypes({
                page: 1,
                pageSize: 1000000,
                afterEquipmentTypeId: 0,
                filter: null
            });

            setEquipmentTypes(equipmentTypes.equipmentTypes);
        };
        const fetchEquipmentSchemas = async () => {
            const equipmentSchemas = await getEquipmentSchemas({
                page: 1,
                pageSize: 1000000,
                afterEquipmentSchemaId: 0,
                filter: null
            });

            setEquipmentSchemas(equipmentSchemas.equipmentSchemas);
        };

        fetchRooms();
        fetchEquipmentTypes();
        fetchEquipmentSchemas();

        return () => {};
    }, [getRooms, getEquipmentTypes, getEquipmentSchemas]);

    const getCurrentFormTypeForSelect = () => {
        console.log(formType.find((type) => type.value === currentFormType))
        return formType.find((type) => type.value === currentFormType);
    };

    const handleFormTypeChange = (item: {label: string, value: FormType}) => {
        setCurrentFormType(item.value);
    }

    const handleRoomChange = (item: SelectValue) => {
        setCurrentRoomOption(item);
        setCurrentRoomId(rooms.find((room) => room.name === item.label)?.id ?? '');
    }

    const handleEquipmentTypeChange = (item: SelectValue) => {
        setCurrentEquipmentTypeOption(item);
        setCurrentEquipmentTypeId(equipmentTypes.find((equipmentType) => equipmentType.name === item.label)?.id ?? '');
    }

    const handleEquipmentSchemaChange = (item: SelectValue) => {
        setCurrentEquipmentSchemaOption(item);
        setCurrentSchemaId(equipmentSchemas.find((equipmentSchema) => equipmentSchema.name === item.label)?.id ?? '');
    }

    const handleInventoryNumberChange = (item: string) => {
        setCurrentInventoryNumber(item);
    }

    const handleSerialNumberChange = (item: string) => {
        setCurrentSerialNumber(item);
    }

    const handleNetworkEquipmentIpChange = (item: string) => {
        setCurrentNetworkEquipmentIp(item);
    }

    const handleCommentChange = (item: string) => {
        setCurrentComment(item);
    }

    const handleStatusChange = (item: SelectValue) => {
        setCurrentStatusOption(item);
        switch (item.label) {
            case 'Не выбрано':
                setCurrentStatus('Unspecified');
                break;
            case 'Исправно':
                setCurrentStatus('Ok');
                break;
            case 'Неисправно':
                setCurrentStatus('Malfunction');
                break;
            case 'Сообщение об ошибке':
                setCurrentStatus('Error');
                break;
        }
    }

    const handleEquipmentCountChange = (item: string | number) => {
        setCurrentEquipmentCount(item);
    }

    const {
        createEquipment,
    } = useEquipments();

    const handleSaveButtonClick = async () => {
        await createEquipment({
            roomId: currentRoomId,
            schemaId: currentSchemaId,
            inventoryNumber: currentInventoryNumber,
            serialNumber: currentSerialNumber,
            networkEquipmentIp: currentNetworkEquipmentIp,
            comment: currentComment,
            status: currentStatus,
        });
    }

    return (
        <Form formHeader={'Создание оборудования'} path={['Реестр оборудования']} onSave={handleSaveButtonClick} setCurrentPage={setCurrentPage}>
            <FormField fieldName={'Тип добавления оборудования'}>
                <Select options={formType} placeholder={'Выберите тип добавления оборудования'} value={getCurrentFormTypeForSelect()} onChange={handleFormTypeChange} minWidth={'calc((100% - 32px) / 2)'}/>
            </FormField>

            <FormField fieldName={'Название аудитории'}>
                <Select options={[
                    ...rooms?.map((room, index) => {
                        return { label: room.name, value: index + 1 }
                    })]} placeholder={'Выберите название аудитории'} value={currentRoomOption} onChange={handleRoomChange} minWidth={'calc((100% - 32px) / 2)'}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Тип оборудования (обязательно)'}>
                    <Select options={[
                        ...equipmentTypes?.map((equipmentType, index) => {
                            return { label: equipmentType.name, value: index + 1 }
                        })]} placeholder={'Выберите тип оборудования'} value={currentEquipmentTypeOption} onChange={handleEquipmentTypeChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Модель оборудования (обязательно)'}>
                    <Select options={[
                        ...equipmentSchemas?.filter((equipmentSchema) => equipmentSchema.type.id == currentEquipmentTypeId).map((equipmentSchema, index) => {
                            return { label: equipmentSchema.name, value: index + 1 }
                        })]} placeholder={'Выберите модель оборудования'} value={currentEquipmentSchemaOption} onChange={handleEquipmentSchemaChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            {isOneFormType && (
                <FormField fieldName={'Параметры'}>
                    <Textarea placeholder={'Заполняется автоматически'}/>
                </FormField>
            )}

            {isOneFormType && (
                <FormFieldsGroup>
                    <FormField fieldName={'Инвентарный номер'}>
                        <InputText placeholder={'Инвентарный номер оборудования'} onChange={handleInventoryNumberChange}/>
                    </FormField>

                    <FormField fieldName={'Серийный номер'}>
                        <InputText placeholder={'Серийный номер оборудования'} onChange={handleSerialNumberChange}/>
                    </FormField>
                </FormFieldsGroup>
            )}

            {isOneFormType && (
                <FormField fieldName={'IP (для сетевого оборудования)'}>
                    <InputText placeholder={'IP для оборудования'} onChange={handleNetworkEquipmentIpChange}/>
                </FormField>
            )}

            {isOneFormType && (
                <FormField fieldName={'Комментарий'}>
                    <Textarea placeholder={'Добавьте дополнительную информацию'} onChange={handleCommentChange}/>
                </FormField>
            )}

            {isOneFormType && (
                <FormField fieldName={'Статус'}>
                    <Select options={equipmentStatus} placeholder={'Выберите статус оборудования'} value={currentStatusOption} onChange={handleStatusChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            )}

            {isManyFormType && (
                <FormField fieldName={'Количество'}>
                    <InputNumber placeholder={'Введите количество оборудования'} onChange={handleEquipmentCountChange}/>
                </FormField>
            )}
        </Form>
    )
}