import {SelectValue} from "../../../types/types.ts";

export type WithName<T> = T & { name: string, id: number | string };

export function mapToSelectValue<T extends object>(values: WithName<T>[]): SelectValue[] {
    return values.map((value) => ({
        label: value.name,
        value: value.id,
    }))
}

