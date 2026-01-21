import {FC, useEffect, useState} from "react";
import {Form} from "../../../components/Form/Form.tsx";
import {Select, Textarea, InputText, InputNumber} from "urfu-ui-kit-react";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {FormFieldsGroup} from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";
import {useEquipments} from '../../../store/hooks.ts';
import {
    EquipmentModel,
    EquipmentStatus,
} from '../../../types/apiTypes.ts';
import {Nullable, SelectValue} from "../../../types/types.ts";
import {equipmentStatus} from '../../../constants/enums.ts';
import {mapToSelectValue} from "../EquipmentRegistryFilterForm/utils.ts";
import {useNavigate} from "react-router-dom";
import {AppRoutes} from "../../../constants/routes/enums.ts";
import {useAppContext} from "../../../contexts/AppContext.tsx";
import {convertEquipmentStatus} from "../../../mappers/simleMappers.ts";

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

interface Props {
    editPage?: boolean;
    currentEquipment?: EquipmentModel;
}

export const EquipmentRegistryCreateForm: FC<Props> = ({editPage, currentEquipment}) => {
    console.log(editPage, currentEquipment);

    const navigate = useNavigate();

    const {rooms, equipmentSchemas} = useAppContext();

    const {roomsList, fetchRooms, currentRoom} = rooms;

    const {equipmentSchemasList, fetchEquipmentSchemas, currentEquipmentSchema} = equipmentSchemas;

    const [currentFormType, setCurrentFormType] = useState<FormType | 0>(editPage ? 1 : 0);

    const [currentRoomId, setCurrentRoomId] = useState<number | string>(currentEquipment?.roomId || '');
    const [currentRoomOption, setCurrentRoomOption] = useState<Nullable<SelectValue>>(null);

    const [currentSchemaId, setCurrentSchemaId] = useState<Nullable<number>>(currentEquipment?.schemaId || null);
    const [currentEquipmentSchemaOption, setCurrentEquipmentSchemaOption] = useState<Nullable<SelectValue>>(null);

    const [currentInventoryNumber, setCurrentInventoryNumber] = useState<Nullable<string>>(currentEquipment?.inventoryNumber || null);
    const [currentSerialNumber, setCurrentSerialNumber] = useState<Nullable<string>>(currentEquipment?.serialNumber || null);

    const [currentNetworkEquipmentIp, setCurrentNetworkEquipmentIp] = useState<Nullable<string>>(currentEquipment?.networkEquipmentIp || null);

    const [currentComment, setCurrentComment] = useState<Nullable<string>>(currentEquipment?.comment || null);
    const [currentStatus, setCurrentStatus] = useState<Nullable<EquipmentStatus>>(currentEquipment?.status || null);
    const [currentStatusOption, setCurrentStatusOption] = useState<Nullable<SelectValue>>(
        currentEquipment?.status
            ? {value: currentEquipment.status, label: convertEquipmentStatus(currentEquipment.status)}
            : null
    );
    const [currentEquipmentCount, setCurrentEquipmentCount] = useState<number | string>('');

    const [currentRooms, setCurrentRooms] = useState<SelectValue[]>([]);
    const [currentEquipmentSchemas, setCurrentEquipmentSchemas] = useState<SelectValue[]>([]);

    const isOneFormType = currentFormType === 1;
    const isManyFormType = currentFormType === 2;

    useEffect(() => {
        if (!currentRoom.data || !currentEquipment) return;

        setCurrentRoomOption({ value: currentEquipment.roomId, label: currentRoom.data.name})
    }, [currentRoom.data]);

    useEffect(() => {
        if (!currentEquipmentSchema.data || !currentEquipment) return;

        setCurrentEquipmentSchemaOption({value: currentEquipment.schemaId, label: currentEquipmentSchema.data.name});
    }, [currentEquipmentSchema.data]);

    useEffect(() => {
        fetchRooms({
            page: 1,
            pageSize: 100,
            filter: null,
        });
        fetchEquipmentSchemas({
            page: 1,
            pageSize: 100,
            filter: null,
        });
    }, []);

    useEffect(() => {
        if (!roomsList.data) {
            setCurrentRooms([]);
        } else {
            const selectValues = mapToSelectValue(roomsList.data);
            setCurrentRooms(selectValues);
        }
    }, [roomsList]);

    useEffect(() => {
        if (!equipmentSchemasList.data) {
            setCurrentEquipmentSchemas([])
        } else {
            const selectValue = mapToSelectValue(equipmentSchemasList.data);
            setCurrentEquipmentSchemas(selectValue);
        }
    }, [equipmentSchemasList]);

    const getCurrentFormTypeForSelect = () => {
        return formType.find((type) => type.value === currentFormType);
    };

    const getParameters = () => {
        if (!equipmentSchemasList.data) return '';

        const schema = equipmentSchemasList.data.find((schema) => schema.id === currentSchemaId);

        if (!schema) return '';

        return Object.entries(schema.parameterValues)
            .filter(([_, value]) => value && value.trim() !== '')
            .map(([key, value]) => `${key}=${value}`)
            .join('\n');
    }

    const handleFormTypeChange = (item: { label: string, value: FormType }) => {
        setCurrentFormType(item.value);
    }

    const handleRoomChange = (item: SelectValue) => {
        setCurrentRoomOption(item);
        setCurrentRoomId(item.value);
    }

    const handleEquipmentSchemaChange = (item: SelectValue) => {
        setCurrentEquipmentSchemaOption(item);
        setCurrentSchemaId(+item.value);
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
        if (!currentSchemaId) {
            alert('Выберите модель оборудования');
            return;
        }

        await createEquipment({
            roomId: currentRoomId,
            schemaId: currentSchemaId,
            inventoryNumber: currentInventoryNumber,
            serialNumber: currentSerialNumber,
            networkEquipmentIp: currentNetworkEquipmentIp,
            comment: currentComment,
            status: currentStatus,
            count: +currentEquipmentCount,
        });

        navigate(AppRoutes.EQUIPMENT_REGISTRY);
    }

    return (
        <Form formHeader={`${editPage ? 'Редактирование' : 'Добавление'} оборудования`} path={['Реестр оборудования']} onSave={handleSaveButtonClick}>
            {!editPage && (
                <FormField fieldName={'Тип добавления оборудования'}>
                    <Select options={formType} placeholder={'Выберите тип добавления оборудования'}
                            value={getCurrentFormTypeForSelect()} onChange={handleFormTypeChange}
                            minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            )}

            <FormField fieldName={'Название аудитории'}>
                <Select
                    options={currentRooms}
                    placeholder={'Выберите название аудитории'}
                    value={currentRoomOption}
                    onChange={handleRoomChange}
                    minWidth={'calc((100% - 32px) / 2)'}
                    disabled={editPage}
                />
            </FormField>

            <FormField fieldName={'Модель оборудования (обязательно)'}>
                <Select
                    options={currentEquipmentSchemas}
                    placeholder={'Выберите модель оборудования'}
                    value={currentEquipmentSchemaOption}
                    onChange={handleEquipmentSchemaChange}
                    minWidth={'calc((100% - 32px) / 2)'}
                    disabled={editPage}
                />
            </FormField>

            {isOneFormType && (
                <FormField fieldName={'Параметры'}>
                    <Textarea value={getParameters()} placeholder={'Заполняется автоматически'} disabled/>
                </FormField>
            )}

            {isOneFormType && (
                <FormFieldsGroup>
                    <FormField fieldName={'Инвентарный номер'}>
                        <InputText value={currentInventoryNumber} placeholder={'Инвентарный номер оборудования'}
                                   onChange={(e: any) => handleInventoryNumberChange(e.target.value)}/>
                    </FormField>

                    <FormField fieldName={'Серийный номер'}>
                        <InputText value={currentSerialNumber} placeholder={'Серийный номер оборудования'}
                                   onChange={(e: any) => handleSerialNumberChange(e.target.value)}/>
                    </FormField>
                </FormFieldsGroup>
            )}

            {isOneFormType && (
                <FormField fieldName={'IP (для сетевого оборудования)'}>
                    <InputText value={currentNetworkEquipmentIp} placeholder={'IP для оборудования'}
                               onChange={(e: any) => handleNetworkEquipmentIpChange(e.target.value)}/>
                </FormField>
            )}

            {isOneFormType && (
                <FormField fieldName={'Комментарий'}>
                    <Textarea value={currentComment} placeholder={'Добавьте дополнительную информацию'}
                              onChange={(e: any) => handleCommentChange(e.target.value)}/>
                </FormField>
            )}

            {isOneFormType && (
                <FormField fieldName={'Статус'}>
                    <Select options={equipmentStatus} placeholder={'Выберите статус оборудования'}
                            value={currentStatusOption} onChange={handleStatusChange}
                            minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            )}

            {isManyFormType && (
                <FormField fieldName={'Количество'}>
                    <InputNumber value={currentEquipmentCount} placeholder={'Введите количество оборудования'}
                                 onChange={(e: any) => handleEquipmentCountChange(e.target.value)}/>
                </FormField>
            )}
        </Form>
    )
}