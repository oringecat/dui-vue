export const emptyText = '-'

export enum ValueType {
    Single = 1, // 单选
    Multiple = 2, // 多选
    Text = 3, // 文本
    Number = 4 // 数字
}

export const valueTypeOptions: Readonly<Common.SelectOption[]> = [
    { label: '单选', value: ValueType.Single },
    { label: '多选', value: ValueType.Multiple },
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