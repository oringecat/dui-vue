import { createOptions } from '@/helpers/options'

export const emptyText = '-'

// 输入方式
export enum ValueType {
    Single = 1, // 单选
    Multiple = 2, // 多选
    Text = 3, // 文本
    Number = 4 // 数字
}

export const { options: valueTypeOptions } = createOptions<ValueType>([
    { label: 'common.valueType.single', value: ValueType.Single },
    { label: 'common.valueType.multiple', value: ValueType.Multiple },
    { label: 'common.valueType.text', value: ValueType.Text },
    { label: 'common.valueType.number', value: ValueType.Number }
])

// 图片类型
export const imageTypes: Readonly<string[]> = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/bmp'
]

// 多语言
export enum Language {
    ZhCN = 'zh-CN',
    EnUS = 'en-US'
}

export const { options: languageOptions, getLabel: getLanguageLabel } = createOptions<Language>([
    { label: '简体中文', value: Language.ZhCN },
    { label: 'English', value: Language.EnUS }
], false)