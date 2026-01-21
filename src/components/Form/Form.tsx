import {FC, ReactNode} from "react";
import {useNavigate} from 'react-router-dom';
import {Button} from "urfu-ui-kit-react";
import {Path} from "../Path/Path";
import './Form.css';
import {Nullable} from '../../types/types.ts';

interface FormProps {
    formHeader: string;
    children: ReactNode;
    path?: string[];
    onSave?: Nullable<Function>;
    step?: number;
    setStep?: (step: number) => void;
    lastStep?: number;
    ignoreContainerPadding?: boolean;
    onClear?: () => void;
}

export const Form: FC<FormProps> = (
    {
        formHeader,
        children,
        path,
        step,
        setStep,
        lastStep,
        onSave,
        onClear,
        ignoreContainerPadding = false,
    }) => {
    const navigate = useNavigate();

    const handleBackClick = () => {
        if (!setStep || !step) return;
        setStep(step - 1);
    }

    const handleNextClick = () => {
        if (!setStep || !step) return;
        setStep(step + 1);
    };

    const handleSaveClick = () => {
        onSave && onSave();
    }

    const handleExitClick = () => {
        // Возвращаемся на страницу таблицы (убираем последний сегмент пути)
        const currentPath = window.location.pathname;
        const basePath = currentPath.split('/').slice(0, -1).join('/') || '/';
        navigate(basePath);
        onClear && onClear();
    }

    const getButtons = () => {
        if (!step || !lastStep || !setStep) {
            return (
                <div className={'formButtons'}>
                    <Button size={'small'} onClick={handleSaveClick}>Сохранить</Button>
                    <Button size={'small'} onClick={handleExitClick} variant={'danger-outline'}>Сброс</Button>
                </div>
            );
        }

        if (lastStep === step) {
            return (
                <div className={'formButtons'}>
                    <Button size={'small'} variant={'simple'} onClick={handleBackClick}>Назад</Button>
                    <Button size={'small'} onClick={handleSaveClick}>Сохранить</Button>
                </div>
            )
        }

        if (step === 1) {
            return (
                <div className={'formButtons'}>
                    <Button size={'small'} variant={'outline'} onClick={handleNextClick}>Далее</Button>
                </div>
            )
        }

        if (step < lastStep) {
            return (
                <div className={'formButtons'}>
                    <Button size={'small'} variant={'simple'} onClick={handleBackClick}>Назад</Button>
                    <Button size={'small'} variant={'outline'} onClick={handleNextClick}>Далее</Button>
                </div>
            )
        }
    };

    const handlePathClick = () => {
        const currentPath = window.location.pathname;
        const basePath = currentPath.split('/').slice(0, 2).join('/') || '/';
        console.log(basePath);
        navigate(basePath);
    };

    return (
        <div className={'formWrap'}>
            {path && <Path path={path} onClick={handlePathClick} currentPage={formHeader}/>}
            <h3 className={'clr-blue-main'}>{formHeader}</h3>
            <div className={'formContainer'} style={ignoreContainerPadding ? {padding: '0'} : {}}>
                <div className={'formBody'}>
                    {children}
                </div>

                {getButtons()}
            </div>
        </div>
    );
};