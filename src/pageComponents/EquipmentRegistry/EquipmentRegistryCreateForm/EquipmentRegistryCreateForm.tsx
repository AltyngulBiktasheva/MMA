import {FC, JSX, useEffect, useState} from "react";
import {Form} from "../../../components/Form/Form.tsx";
import {Select} from "../../../components/ActionComponents/Select/Select.tsx";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {FormFieldsGroup} from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";
import {Textarea} from "../../../components/ActionComponents/Textarea/Textarea.tsx";
import {Input} from "../../../components/ActionComponents/Input/Input.tsx";
import {useEquipments, useEquipmentSchemas, useEquipmentTypes, useRooms} from '../../../hooks/hooks.ts';
import {
    EquipmentSchemaModel,
    EquipmentStatus,
    EquipmentTypeModel,
    RoomModel
} from '../../../types/apiTypes.ts';

type FormType = 'one' | 'many';

const formType: {label: FormType, value: string}[] = [
    {
        label: 'one',
        value: 'Одно оборудование'
    },
    {
        label: 'many',
        value: 'Несколько оборудований'
    }
];
const audienceName = [
    {
        label: 0,
        value: 'Не выбрано',
    },
    {
        label: 1,
        value: 'Audience1',
    },
    {
        label: 2,
        value: 'Audience2',
    }
];
const equipmentType = [
    {
        label: 0,
        value: 'Не выбрано',
    },
    {
        label: 1,
        value: 'type1',
    },
    {
        label: 2,
        value: 'type2',
    }
];
const equipmentState = [
    {
        label: 0,
        value: 'Не выбрано',
    },
    {
        label: 1,
        value: 'Исправно',
    },
    {
        label: 2,
        value: 'Не исправно',
    }
];

export const EquipmentRegistryCreateForm: FC = () => {
    const [currentFormType, setCurrentFormType] = useState<FormType>('one');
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

    const isOneFormType = currentFormType === 'one';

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
        return formType.find((type) => type.label === currentFormType);
    };

    const handleFormTypeChange = (item: {label: FormType, value: string}) => {
        setCurrentFormType(item.label);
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
        <Form formHeader={'Создание оборудования'} path={['Реестр оборудования']} onSave={handleSaveButtonClick}>
            <FormField fieldName={'Тип добавления оборудования'}>
                <Select items={formType} placeholder={'Выберите тип добавления оборудования'} value={getCurrentFormTypeForSelect()} onValueChange={handleFormTypeChange} minWidth={'calc((100% - 32px) / 2)'}/>
            </FormField>

            <FormField fieldName={'Название аудитории'}>
                <Select items={[
                    ...rooms?.map((room, index) => {
                        return {
                            label: String(index + 1),
                            value: room.name
                        }
                    })]} placeholder={'Выберите название аудитории'} onValueChange={handleRoomChange} minWidth={'calc((100% - 32px) / 2)'}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Тип оборудования (обязательно)'}>
                    <Select items={[
                        ...equipmentTypes?.map((equipmentType, index) => {
                            return {
                                label: String(index + 1),
                                value: equipmentType.name
                            }
                        })]} placeholder={'Выберите тип оборудования'} onValueChange={handleEquipmentTypeChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Модель оборудования (обязательно)'}>
                    <Select items={[
                        ...equipmentSchemas?.filter((equipmentSchema) => equipmentSchema.type.id == currentEquipmentTypeId).map((equipmentSchema, index) => {
                            return {
                                label: String(index + 1),
                                value: equipmentSchema.name
                            }
                        })]} placeholder={'Выберите модель оборудования'} onValueChange={handleEquipmentSchemaChange} minWidth={'calc((100% - 32px) / 2)'}/>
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
                        <Input placeholder={'Инвентарный номер оборудования'} onValueChange={handleInventoryNumberChange}/>
                    </FormField>

                    <FormField fieldName={'Серийный номер'}>
                        <Input placeholder={'Серийный номер оборудования'} onValueChange={handleSerialNumberChange}/>
                    </FormField>
                </FormFieldsGroup>
            )}

            {isOneFormType && (
                <FormField fieldName={'IP (для сетевого оборудования)'}>
                    <Input placeholder={'IP для оборудования'} onValueChange={handleNetworkEquipmentIpChange}/>
                </FormField>
            )}

            {isOneFormType && (
                <FormField fieldName={'Комментарий'}>
                    <Textarea placeholder={'Добавьте дополнительную информацию'} onValueChange={handleCommentChange}/>
                </FormField>
            )}

            {isOneFormType && (
                <FormField fieldName={'Статус'}>
                    <Select items={equipmentState} placeholder={'Выберите статус оборудования'} onValueChange={handleStatusChange} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            )}

            {!isOneFormType && (
                <FormField fieldName={'Количество'}>
                    <Input placeholder={'Введите количество оборудования'} onValueChange={handleEquipmentCountChange}/>
                </FormField>
            )}
        </Form>
    )
}