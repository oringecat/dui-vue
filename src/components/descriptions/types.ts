export interface CellField<T> {
    field: keyof T | (string & {});
    label: string | (() => string);
    decimal?: number; // 保留小数点位数
    entireRow?: boolean; // 是否整行显示
    show?: boolean; // 是否显示
    formatValue?: () => unknown;
}