import {FC, useState} from "react";
import {Radio, Message, TreeView, SearchSelect} from 'urfu-ui-kit-react';
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {Nullable} from "../../../types/types.ts";

const selectOptions = [
    {
        label: 'Первый вариант',
        value: 1
    },
    {
        label: 'Второй вариант',
        value: 2
    },
    {
        label: 'Третий вариант',
        value: 3
    },
    {
        label: 'Четвертый вариант',
        value: 4
    },
    {
        label: 'Пятый вариант',
        value: 5
    }
];

const options = [
    {
        id: 1,
        parentId: null,
        title: 'Корневая папка 1'
    },
    {
        id: 2,
        parentId: 1,
        title: 'Подпапка 1.1'
    },
    {
        id: 3,
        parentId: 1,
        title: 'Подпапка 1.2'
    },
    {
        id: 4,
        parentId: 2,
        title: 'Файл 1.1.1'
    },
    {
        id: 5,
        parentId: 2,
        title: 'Файл 1.1.2'
    },
    {
        id: 6,
        parentId: null,
        title: 'Корневая папка 2'
    },
    {
        id: 7,
        parentId: 6,
        title: 'Подпапка 2.1'
    },
    {
        id: 8,
        parentId: 7,
        title: 'Файл 2.1.1'
    }
];

type Option = {
    id: number;
    parentId: Nullable<number>;
    title: string;
}

type SelectedRadioType = 'Scientific' | 'Student' | 'Other';

export const SecondStep: FC = () => {
    const [selectedRadio, setSelectedRadio] = useState<Nullable<SelectedRadioType>>(null);

    const [institute, setInstitute] = useState<Nullable<Option>>(null);

    const handleRadioClick = (value: SelectedRadioType) => {
        if (selectedRadio === value) {
            setSelectedRadio(null);
            return;
        }

        setSelectedRadio(value);
    };

    const handleInstituteChange = (value: Option) => {
        setInstitute(value);
    };

    const handleInstituteClear = () => setInstitute(null);

    return (
        <>
            <FormField fieldName={''}>
                <Radio checked={selectedRadio === 'Scientific'}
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
                <Radio checked={selectedRadio === 'Student'}
                       onClick={() => handleRadioClick('Student')}>Студенческие</Radio>
                <div style={{marginLeft: '26px'}}>
                    <Message>
                        Мероприятия, проводимые по инициативе студенческих организаций и объединений. Согласуется в СЭД
                        председателем Союза студентов.
                    </Message>
                </div>
            </FormField>

            <FormField fieldName={''}>
                <Radio checked={selectedRadio === 'Other'} onClick={() => handleRadioClick('Other')}>Прочие</Radio>
                <div style={{marginLeft: '26px'}}>
                    <Message>
                        Мероприятия, проводимые по инициативе работников университета. Согласуется в СЭД руководителем
                        подразделения.
                    </Message>
                </div>
            </FormField>

            {selectedRadio === 'Scientific' && (
                <>
                    <FormField fieldName={'Выберите институт или подразделение'}>
                        <TreeView data={options} isClearable onClick={handleInstituteChange}
                                  onDelete={handleInstituteClear} value={institute?.title}/>

                    </FormField>
                    {institute && (
                        <FormField fieldName={'Выберите ответственного согласующего'}>
                            <SearchSelect options={selectOptions}/>
                        </FormField>
                    )}
                </>
            )}
        </>
    )
}