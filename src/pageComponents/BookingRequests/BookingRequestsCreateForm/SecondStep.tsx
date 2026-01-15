import {FC, useEffect, useState} from "react";
import {Radio, Message, TreeView, SearchSelect} from 'urfu-ui-kit-react';
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {Nullable, SelectValue} from "../../../types/types.ts";
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../store';
import {
    changeCoordinatorDepartmentHandler,
    changeCoordinatorHandler,
    changeEventCoordinatorTypeHandler,
} from '../../../store/actions.ts';
import {InstituteDepartmentResponseDto, LkEmployeeDto, RoomEventCoordinatorType} from '../../../types/apiTypes.ts';
import {useInstituteCoordinators} from '../../../hooks/hooks.ts';

type Option = {
    id: string;
    parentId: Nullable<string>;
    title: string;
}

type SelectedRadioType = 'Scientific' | 'Student' | 'Other';

type FilterType = {
    employee: LkEmployeeDto[];
}

export const SecondStep: FC = () => {
    const dispatch = useDispatch();
    const currentEventCoordinatorType = useSelector((state: RootState) => state.bookingForm.eventCoordinatorType);
    const currentCoordinatorDepartment = useSelector((state: RootState) => state.bookingForm.coordinatorDepartment);
    const currentCoordinator = useSelector((state: RootState) => state.bookingForm.coordinator);

    const handleEventCoordinatorTypeUpdate = (item: RoomEventCoordinatorType) => {
        dispatch(changeEventCoordinatorTypeHandler(item));
    };
    const handleCoordinatorDepartmentUpdate = (item: Nullable<{ id: string; title: string; }>) => {
        dispatch(changeCoordinatorDepartmentHandler(item));
    };
    const handleCoordinatorUpdate = (item: Nullable<{ id: string; title: string; }>) => {
        dispatch(changeCoordinatorHandler(item));
    };

    const [selectedRadio, setSelectedRadio] = useState<Nullable<SelectedRadioType>>(null);

    const [institute, setInstitute] = useState<Nullable<Option>>(null);
    const [coordinator, setCoordinator] = useState<Nullable<LkEmployeeDto>>(null);

    const [departments, setDepartments] = useState<InstituteDepartmentResponseDto[]>([]);
    const [responsible, setResponsible] = useState<LkEmployeeDto[]>([]);

    const [selectedFilters, setSelectedFilters] = useState<FilterType>({ employee: [] });
    const [currentInstituteId, setCurrentInstituteId] = useState<string | null>(null);

    const handleRadioClick = (value: SelectedRadioType) => {
        if (selectedRadio === value) {
            setSelectedRadio(null);
            return;
        }

        setSelectedRadio(value);
        handleEventCoordinatorTypeUpdate(value);
    };

    const handleInstituteChange = (value: Option) => {
        setInstitute(value);
        handleCoordinatorDepartmentUpdate({ id: value.id, title: value.title });
    };

    const handleInstituteClear = () => {
        setInstitute(null);
        handleCoordinatorDepartmentUpdate(null);
    };

    const handleCoordinatorChange = (value: SelectValue) => {
        const coordinator = responsible?.find((resp) => resp.fullName === value.label)!;
        setCoordinator(coordinator);
        handleCoordinatorUpdate({ id: coordinator.userId, title: coordinator.fullName });
    };

    const {
        getDepartmentsList,
        getResponsibleList,
    } = useInstituteCoordinators();

    useEffect(() => {
        const fetchDepartments = async () => {
            const departments = await getDepartmentsList();
            if (departments.length > 0) { setDepartments(departments); }
        };
        const fetchResponsible = async () => {
            const responsible = await getResponsibleList();
            if (responsible.length > 0) { setResponsible(responsible); }
        };

        fetchDepartments();
        fetchResponsible();

        return () => {};
    }, [getDepartmentsList, getResponsibleList]);

    return (
        <>
            <FormField fieldName={''}>
                <Radio checked={currentEventCoordinatorType === 'Scientific'}
                       onClick={() => handleRadioClick('Scientific')}>Научные</Radio>
                <div style={{marginLeft: '26px'}}>
                    <Message>
                        Мероприятия, проводимые по инициативе подразделений, преподавателей или научных сотрудников, не
                        входящие в учебную нагрузку преподавателя. Согласуется в СЭД ответственным от
                        института/подразделения – в блоке «Согласующий» выберите институт/подразделение, ответственное
                        за мероприятие, и ответственного согласующего.
                    </Message>
                </div>
            </FormField>

            <FormField fieldName={''}>
                <Radio checked={currentEventCoordinatorType === 'Student'}
                       onClick={() => handleRadioClick('Student')}>Студенческие</Radio>
                <div style={{marginLeft: '26px'}}>
                    <Message>
                        Мероприятия, проводимые по инициативе студенческих организаций и объединений. Согласуется в СЭД
                        председателем Союза студентов.
                    </Message>
                </div>
            </FormField>

            <FormField fieldName={''}>
                <Radio checked={currentEventCoordinatorType === 'Other'}
                       onClick={() => handleRadioClick('Other')}>Прочие</Radio>
                <div style={{marginLeft: '26px'}}>
                    <Message>
                        Мероприятия, проводимые по инициативе работников университета. Согласуется в СЭД руководителем
                        подразделения.
                    </Message>
                </div>
            </FormField>

            {currentEventCoordinatorType === 'Scientific' && (
                <>
                    <FormField fieldName={'Выберите институт или подразделение'}>
                        <TreeView
                            data={departments.map((department) => {
                                return { id: department.id, title: department.instituteName, parentId: department.parentId }
                            })}
                            isClearable
                            isSearchable
                            onClick={handleInstituteChange}
                            onDelete={handleInstituteClear}
                            value={currentCoordinatorDepartment?.title}/>

                    </FormField>
                    {currentCoordinatorDepartment && (
                        <FormField fieldName={'Выберите ответственного согласующего'}>
                            <SearchSelect
                                options={[...responsible?.map((responsible, index) => {
                                    return { label: responsible.fullName, value: index + 1 }
                                })]}
                                placeholder={'Введите ФИО сотрудника'}
                                value={{ label: currentCoordinator?.title, value: responsible?.indexOf(responsible?.find((resp) => resp.userId === currentCoordinator?.id && resp.fullName === currentCoordinator?.title)!) + 1 }}
                                onChange={(e: SelectValue) => {handleCoordinatorChange(e)}}/>
                        </FormField>
                    )}
                </>
            )}
        </>
    )
}