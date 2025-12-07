import {FC} from "react";

export const FileLoader: FC = () => {
    return (
        <label id="fileinput" className="u-file">
            <input type="file" id="fileinput"/>
            <i className="u-file-icon"></i>
            <p className="u-file-title">Перетащите сюда файлы или нажмите, чтобы выбрать</p>
            <p className="u-file-subtitle">Максимальный размер файла 8 Мб</p>
        </label>
    )
}