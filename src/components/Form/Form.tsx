import {FC, ReactNode} from "react";
import {Button} from "urfu-ui-kit-react"
import {Path} from "../Path/Path";
import './Form.css'
import {CurrentPage, Nullable} from '../../types/types.ts';

interface FormProps {
    formHeader: string;
    children: ReactNode;
    path?: string[];
    onSave?: Nullable<Function>;
    step?: number;
    setStep?: (step: number) => void;
    lastStep?: number;
    ignoreContainerPadding?: boolean;
    setCurrentPage?: (page: CurrentPage) => void;
    onClear?: () => void;
}

export const Form: FC<FormProps> = ({formHeader, children, path, step, setStep, lastStep, onSave, setCurrentPage, onClear, ignoreContainerPadding = false }) => {
    const handleBackClick = () => {
        if (!setStep || !step) return;

        setStep(step - 1);
    }

    const handleNextClick = () => {
        if (!setStep || !step) return;

        setStep (step + 1);
    };

    const handleSaveClick = () => {
        onSave && onSave();
        setCurrentPage && setCurrentPage('tablePage');
    }

    const handleExitClick = () => {
        setCurrentPage && setCurrentPage('tablePage');
        onClear && onClear();
    }

    const getButtons = () => {
        if (!step || !lastStep || !setStep) {
            return (
                <div className={'formButtons'}>
                    <Button size={'small'} onClick={handleSaveClick}>Сохранить</Button>
                    <Button size={'small'} onClick={handleExitClick} variant={'danger-outline'}>Сбросить</Button>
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

    return (
        <div className={'formWrap'}>
            {path && <Path path={path} onClick={() => setCurrentPage && setCurrentPage('tablePage')} currentPage={formHeader}/>}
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