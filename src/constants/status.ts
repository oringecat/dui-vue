import { createLabelGetter } from '@/helpers/options'

export enum EnableStatus {
    Disabled = 0, // 禁用
    Enabled = 1 // 启用
}

export const enableStatusOptions: Readonly<Common.SelectOption[]> = [
    { label: '启用', value: EnableStatus.Enabled },
    { label: '停用', value: EnableStatus.Disabled }
]

export const getEnableStatusLabel = createLabelGetter(enableStatusOptions)

export enum ShelfStatus {
    Down = 0, // 下架
    Up = 1 // 上架
}

export const shelfStatusOptions: Readonly<Common.SelectOption[]> = [
    { label: '上架', value: ShelfStatus.Up },
    { label: '下架', value: ShelfStatus.Down }
]

export const getShelfStatusLabel = createLabelGetter(shelfStatusOptions)