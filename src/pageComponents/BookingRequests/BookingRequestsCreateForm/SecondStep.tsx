import {FC, useEffect, useState} from "react";
import {Radio, Message, TreeView, SearchSelect} from 'urfu-ui-kit-react';
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {Nullable, Option, SelectValue} from "../../../types/types.ts";
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../store/rootReducer.ts';
import {
    changeCoordinatorDepartmentHandler,
    changeCoordinatorHandler,
    changeEventCoordinatorTypeHandler,
} from '../../../store/actions.ts';
import {
    InstituteCoordinatorEmployeeModel,
    InstituteDepartmentResponseModel,
    RoomEventCoordinatorType
} from '../../../types/apiTypes.ts';
import {useInstituteCoordinators} from '../../../hooks/hooks.ts';

type SelectedRadioType = 'Scientific' | 'Student' | 'Other';

type FilterType = {
    employee: InstituteCoordinatorEmployeeModel[];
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
    const [coordinator, setCoordinator] = useState<Nullable<InstituteCoordinatorEmployeeModel>>(null);

    const [departments, setDepartments] = useState<InstituteDepartmentResponseModel[]>([]);
    const [instituteCoordinators, setInstituteCoordinators] = useState<InstituteCoordinatorEmployeeModel[]>([]);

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
        const coordinator = instituteCoordinators?.find((coordinator) => coordinator.fullName === value.label)!;
        setCoordinator(coordinator);
        handleCoordinatorUpdate({ id: coordinator.userId, title: coordinator.fullName });
    };

    const {
        getDepartmentsList,
        getCoordinatorsList,
    } = useInstituteCoordinators();

    useEffect(() => {
        const fetchDepartments = async () => {
            const departments = await getDepartmentsList();
            if (departments.length > 0) { setDepartments(departments); }
        };
        const fetchInstituteCoordinators = async () => {
            const instituteCoordinators = await getCoordinatorsList();
            if (instituteCoordinators.length > 0) { setInstituteCoordinators(instituteCoordinators); }
        };

        fetchDepartments();
        fetchInstituteCoordinators();

        return () => {};
    }, [getDepartmentsList, getCoordinatorsList]);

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
                                options={[...instituteCoordinators?.map((coordinator, index) => {
                                    return { label: coordinator.fullName, value: index + 1 }
                                })]}
                                placeholder={'Введите ФИО сотрудника'}
                                value={{
                                    label: currentCoordinator?.title,
                                    value: instituteCoordinators?.indexOf(instituteCoordinators?.find((coordinator) =>
                                        coordinator.userId === currentCoordinator?.id && coordinator.fullName === currentCoordinator?.title)!) + 1
                                }}
                                onChange={(e: SelectValue) => {handleCoordinatorChange(e)}}/>
                        </FormField>
                    )}
                </>
            )}
        </>
    )
}