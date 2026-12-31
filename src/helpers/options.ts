import { computed } from 'vue'
import { emptyText } from '@/constants/common'
import { t } from '@/locales'

/**
 * 创建选项函数
 * @param items 
 * @param translate 
 * @returns 
 */
export function createOptions<T>(items: Common.SelectOption<T>[], translate = true) {
    const labelMap = new Map(items.map((item) => [String(item.value), item.label]))

    const getText = (label: string) => translate ? t(label) : label

    const options = computed<Common.SelectOption<T>[]>(() => {
        const filtered = items.filter((item) => item.visible !== false)
        return filtered.map((item) => ({
            label: getText(item.label),
            value: item.value
        }))
    })

    const getLabel = (value: unknown, fallback = emptyText) => {
        const label = labelMap.get(String(value))
        return label == null ? fallback : getText(label)
    }

    return {
        options,
        getLabel
    }
}