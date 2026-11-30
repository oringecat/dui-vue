export const emptyText = '-'

export enum ValueType {
    Enum = 1, // 枚举值
    Text = 2, // 文本
    Number = 3, // 数值
}

export const valueTypeOptions: Readonly<Common.SelectOption[]> = [
    { label: '选项', value: ValueType.Enum },
    { label: '文本', value: ValueType.Text },
    { label: '数字', value: ValueType.Number }
]

// 图片类型
export const ImageTypes: Readonly<string[]> = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/bmp'
]