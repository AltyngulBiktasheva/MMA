import {
    FilterParameterModel,
    FilterMultiParameterModel,
} from '../types/apiTypes.ts';
import {Nullable, SelectValue} from '../types/types.ts';

export const formatDateToApiFormat = (dateString: string | null): string | null => {
    if (!dateString) return null;

    try {
        const date = new Date(dateString);

        if (isNaN(date.getTime())) {
            console.warn('Invalid date format:', dateString);
            return null;
        }

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    } catch (error) {
        console.error('Error formatting date:', error);
        return null;
    }
};

export const mapSingleSelectToBoolean = (value: SelectValue | null): Nullable<boolean> => {
    if (!value || value.value === 'Unspecified') return null;
    return value.value === 'True';
};

export const mapSelectValuesToArray = (values: SelectValue[] | null): Nullable<(string | number)[]> => {
    if (!values || values.length === 0) return null;

    const result = values.map(v => v.value).filter(v => v !== 'Unspecified');
    return result.length > 0 ? result : null;
};

export const mapToSingleFilter = <T>(value: T | null): Nullable<FilterParameterModel<T>> => {
    if (value === null || value === undefined || value === '') return null;

    return {
        value: value as T,
        sortDirection: 'None'
    };
};

export const mapToSingleFilterNumber = (value: number | null): Nullable<FilterParameterModel<number>> => {
    if (value === null || value === undefined) return null;

    return {
        value: +value,
        sortDirection: 'None'
    };
};

export const mapToMultiFilter = <T>(values: T[] | null): Nullable<FilterMultiParameterModel<T>> => {
    if (!values || values.length === 0) return null;

    return {
        values: values as T[],
        sortDirection: 'None'
    };
};