import { FC, useEffect, useState } from "react";
import { Radio, Message, TreeView, SearchSelect } from 'urfu-ui-kit-react';
import { FormField } from "../../../components/Form/FormField/FormField.tsx";
import { Nullable, Option, SelectValue } from "../../../types/types.ts";
import { useBookingRequestForm } from "../../../contexts/BookingRequestsFormContext.tsx";
import {
    InstituteDepartmentResponseModel,
    InstituteCoordinatorEmployeeModel,
    ScientificRoomEventCoordinatorModel
} from '../../../types/apiTypes.ts';
import {useAppContext} from "../../../contexts/AppContext.tsx";

type SelectedRadioType = 'ScientificRoomEventCoordinatorModel' | 'StudentRoomEventCoordinatorModel' | 'OtherRoomEventCoordinatorModel';

export const SecondStep: FC = () => {
    const { secondStep, updateSecondStep } = useBookingRequestForm();
    const [departments, setDepartments] = useState<InstituteDepartmentResponseModel[]>([]);
    const [instituteCoordinatorsList, setInstituteCoordinatorsList] = useState<InstituteCoordinatorEmployeeModel[]>([]);
    const [selectedInstitute, setSelectedInstitute] = useState<Nullable<Option>>(null);
    const [selectedCoordinator, setSelectedCoordinator] = useState<Nullable<SelectValue>>(null);

    const {instituteCoordinators} = useAppContext();
    const {
        departmentsList,
        responsibleList,
        fetchDepartmentsList,
        fetchResponsibleList
    } = instituteCoordinators;

    useEffect(() => {
        // if (!departmentsList.data) {
            fetchDepartmentsList();
        // }

        // if (!responsibleList.data) {
            fetchResponsibleList();
        // }
    }, []);

    useEffect(() => {
        if (!departmentsList.data) {
            setDepartments([])
        } else {
            setDepartments(departmentsList.data);
        }
    }, [departmentsList]);

    useEffect(() => {
        if (!responsibleList.data) {
            setInstituteCoordinatorsList([])
        } else {
            setInstituteCoordinatorsList(responsibleList.data);

            if (secondStep.roomEventCoordinator.$type === 'ScientificRoomEventCoordinatorModel') {
                const roomEventCoordinator = secondStep.roomEventCoordinator;

                const coordinator = responsibleList.data.find((r) =>
                    r.userId === roomEventCoordinator.coordinatorId);

                setSelectedCoordinator(coordinator ? {value: coordinator.userId, label: coordinator.fullName} : null)
            }


        }
    }, [responsibleList]);

    const handleRadioClick = (value: SelectedRadioType) => {
        updateSecondStep({
            roomEventCoordinator: {
                $type: value,
                coordinatorDepartmentId: value === 'ScientificRoomEventCoordinatorModel' ? secondStep.roomEventCoordinator.coordinatorDepartmentId : null,
                coordinatorId: value === 'ScientificRoomEventCoordinatorModel' ? secondStep.roomEventCoordinator.coordinatorId : null
            }
        });
    };

    const handleInstituteChange = (value: Option) => {
        setSelectedInstitute(value);
        updateSecondStep({
            roomEventCoordinator: {
                ...secondStep.roomEventCoordinator,
                coordinatorDepartmentId: value.id,
                coordinatorId: null // Сбрасываем выбор координатора при смене института
            }
        });
        setSelectedCoordinator(null);
    };

    const handleInstituteClear = () => {
        setSelectedInstitute(null);
        updateSecondStep({
            roomEventCoordinator: {
                ...secondStep.roomEventCoordinator,
                coordinatorDepartmentId: null,
                coordinatorId: null
            }
        });
        setSelectedCoordinator(null);
    };

    const handleCoordinatorChange = (value: SelectValue) => {
        setSelectedCoordinator(value);
        const coordinator = instituteCoordinatorsList.find(c => c.fullName === value.label);

        if (coordinator) {
            updateSecondStep({
                roomEventCoordinator: {
                    ...secondStep.roomEventCoordinator,
                    coordinatorId: coordinator.userId
                }
            });
        }
    };

    // Получаем координаторов для выбранного института
    const getFilteredCoordinators = () => {
        if (!selectedInstitute || !instituteCoordinatorsList.length) return [];

        return instituteCoordinatorsList
            .filter(coordinator => coordinator.instituteId === selectedInstitute.id)
            .map((coordinator) => ({
                label: coordinator.fullName,
                value: coordinator.userId,
            }));
    };

    // Получаем текст для TreeView
    const getInstituteTreeViewValue = () => {
        if (selectedInstitute?.title) return selectedInstitute.title;

        const scientificRoomEventCoordinator = secondStep.roomEventCoordinator as ScientificRoomEventCoordinatorModel;

        const department = departments.find((department) =>
            department.id === scientificRoomEventCoordinator.coordinatorDepartmentId
        );

        if (!department) return '';

        setSelectedInstitute({
            parentId: department.parentId,
            id: department.id,
            title: department.instituteName,
        });

        return department.instituteName;
    };

    // Получаем текущее значение координатора
    const getCoordinatorSelectValue = () => {
        if (!selectedCoordinator) return null;

        let coordinator = instituteCoordinatorsList.find(c =>{
            console.log(c);
            return c.userId === secondStep.roomEventCoordinator.coordinatorId;
        }
        );

        if (coordinator) {
            return {
                label: coordinator.fullName,
                value: coordinator.userId,
            };
        }

        return null;
    };

    return (
        <>
            <FormField fieldName={''}>
                <Radio
                    checked={secondStep.roomEventCoordinator.$type === 'ScientificRoomEventCoordinatorModel'}
                    onClick={() => handleRadioClick('ScientificRoomEventCoordinatorModel')}
                >
                    Научные
                </Radio>
                <div style={{ marginLeft: '26px' }}>
                    <Message>
                        Мероприятия, проводимые по инициативе подразделений, преподавателей или научных сотрудников,
                        не входящие в учебную нагрузку преподавателя. Согласуется в СЭД ответственным от
                        института/подразделения – в блоке «Согласующий» выберите институт/подразделение,
                        ответственное за мероприятие, и ответственного согласующего.
                    </Message>
                </div>
            </FormField>

            <FormField fieldName={''}>
                <Radio
                    checked={secondStep.roomEventCoordinator.$type === 'StudentRoomEventCoordinatorModel'}
                    onClick={() => handleRadioClick('StudentRoomEventCoordinatorModel')}
                >
                    Студенческие
                </Radio>
                <div style={{ marginLeft: '26px' }}>
                    <Message>
                        Мероприятия, проводимые по инициативе студенческих организаций и объединений.
                        Согласуется в СЭД председателем Союза студентов.
                    </Message>
                </div>
            </FormField>

            <FormField fieldName={''}>
                <Radio
                    checked={secondStep.roomEventCoordinator.$type === 'OtherRoomEventCoordinatorModel'}
                    onClick={() => handleRadioClick('OtherRoomEventCoordinatorModel')}
                >
                    Прочие
                </Radio>
                <div style={{ marginLeft: '26px' }}>
                    <Message>
                        Мероприятия, проводимые по инициативе работников университета.
                        Согласуется в СЭД руководителем подразделения.
                    </Message>
                </div>
            </FormField>

            {secondStep.roomEventCoordinator.$type === 'ScientificRoomEventCoordinatorModel' && (
                <>
                    <FormField fieldName={'Выберите институт или подразделение'}>
                        <TreeView
                            data={departments.map((department) => ({
                                id: department.id,
                                title: department.instituteName,
                                parentId: department.parentId
                            }))}
                            isClearable
                            isSearchable
                            onClick={handleInstituteChange}
                            onDelete={handleInstituteClear}
                            value={getInstituteTreeViewValue()}
                            placeholder="Выберите институт или подразделение"
                        />
                    </FormField>

                    {secondStep.roomEventCoordinator.coordinatorDepartmentId && (
                        <FormField fieldName={'Выберите ответственного согласующего'}>
                            <SearchSelect
                                options={getFilteredCoordinators()}
                                placeholder={'Введите ФИО сотрудника'}
                                value={getCoordinatorSelectValue()}
                                onChange={handleCoordinatorChange}
                            />
                        </FormField>
                    )}
                </>
            )}
        </>
    );
};