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

type FormType = 0 | 1; //0 - one, 1 - many

const formType: SelectValue[] = [
    {
        label: 'Одно оборудование',
        value: 0
    },
    {
        label: 'Несколько оборудований',
        value: 1
    }
];
const audienceName: SelectValue[] = [
    {
        label: 'Не выбрано',
        value: 1,
    },
    {
        label: 'Audience1',
        value: 2,
    },
    {
        label: 'Audience2',
        value: 3,
    }
];
const equipmentType: SelectValue[] = [
    {
        value: 0,
        label: 'Не выбрано',
    },
    {
        value: 1,
        label: 'type1',
    },
    {
        value: 2,
        label: 'type2',
    }
];
const equipmentState: SelectValue[] = [
    {
        value: 0,
        label: 'Не выбрано',
    },
    {
        value: 1,
        label: 'Исправно',
    },
    {
        value: 2,
        label: 'Не исправно',
    }
];

interface EquipmentRegistryCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentRegistryCreateForm: FC<EquipmentRegistryCreateFormProps> = ({setCurrentPage}) => {
    const [currentFormType, setCurrentFormType] = useState<FormType>(0);
    const [currentRoomId, setCurrentRoomId] = useState<number | string>('');
    const [currentEquipmentTypeId, setCurrentEquipmentTypeId] = useState<number | string>('');
    const [currentSchemaId, setCurrentSchemaId] = useState<number | string>('');
    const [currentInventoryNumber, setCurrentInventoryNumber] = useState<string | null>(null);
    const [currentSerialNumber, setCurrentSerialNumber] = useState<string | null>(null);
    const [currentNetworkEquipmentIp, setCurrentNetworkEquipmentIp] = useState<string | null>(null);
    const [currentComment, setCurrentComment] = useState<string | null>(null);
    const [currentStatus, setCurrentStatus] = useState<EquipmentStatus | null>(null);
    const [currentEquipmentCount, setCurrentEquipmentCount] = useState<number | string>('');

    const [rooms, setRooms] = useState<RoomModel[]>([]);
    const [equipmentTypes, setEquipmentTypes] = useState<EquipmentTypeModel[]>([]);
    const [equipmentSchemas, setEquipmentSchemas] = useState<EquipmentSchemaModel[]>([]);

    const isOneFormType = currentFormType === 0;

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
        return formType.find((type) => type.value === currentFormType);
    };

    const handleFormTypeChange = (item: {label: string, value: FormType}) => {
        setCurrentFormType(item.value);
    }

    const handleRoomChange = (item: {label: number, value: string}) => {
        setCurrentRoomId(rooms.find((room) => room.name === item.value)?.id ?? '');
    }

    const handleEquipmentTypeChange = (item: {label: number, value: string}) => {
        setCurrentEquipmentTypeId(equipmentTypes.find((equipmentType) => equipmentType.name === item.value)?.id ?? '');
    }

    const handleEquipmentSchemaChange = (item: {label: number, value: string}) => {
        setCurrentSchemaId(equipmentSchemas.find((equipmentSchema) => equipmentSchema.name === item.value)?.id ?? '');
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

    const handleStatusChange = (item: { label: number, value: string }) => {
        switch (item.value) {
            case 'Не выбрано':
                setCurrentStatus(null);
                break;
            case 'Исправно':
                setCurrentStatus('Ok');
                break;
            case 'Не исправно':
                setCurrentStatus('Malfunction');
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
                        return {
                            label: room.name,
                            value: String(index + 1)
                        }
                    })]} placeholder={'Выберите название аудитории'} onChange={handleRoomChange} minWidth={'calc((100% - 32px) / 2)'}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Тип оборудования (обязательно)'}>
                    <Select options={[
                        ...equipmentTypes?.map((equipmentType, index) => {
                            return {
                                value: String(index + 1),
                                label: equipmentType.name
                            }
                        })]} placeholder={'Выберите тип оборудования'} onChange={handleEquipmentTypeChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Модель оборудования (обязательно)'}>
                    <Select options={[
                        ...equipmentSchemas?.filter((equipmentSchema) => equipmentSchema.type.id == currentEquipmentTypeId).map((equipmentSchema, index) => {
                            return {
                                value: String(index + 1),
                                label: equipmentSchema.name
                            }
                        })]} placeholder={'Выберите модель оборудования'} onChange={handleEquipmentSchemaChange} minWidth={'calc((100% - 32px) / 2)'}/>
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
                    <Select options={equipmentState} placeholder={'Выберите статус оборудования'} onChange={handleStatusChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            )}

            {!isOneFormType && (
                <FormField fieldName={'Количество'}>
                    <InputNumber placeholder={'Введите количество оборудования'} onChange={handleEquipmentCountChange}/>
                </FormField>
            )}
        </Form>
    )
}