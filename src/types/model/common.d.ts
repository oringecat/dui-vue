declare namespace Common {
    interface UploadFile {
        url: string;
        name: string;
        width: number; // 原始宽度
        height: number; // 原始高度
    }

    interface SelectOption<T = number> {
        label: string;
        value: T;
        visible?: boolean;
    }
}