export type CurrentPage = 'tablePage' | "createFormPage";

export type SelectValue = {
    label: string;
    value: string | number;
}

export type Option = {
    id: string;
    parentId: Nullable<string>;
    title: string;
}

export type Nullable<T> = T | null;