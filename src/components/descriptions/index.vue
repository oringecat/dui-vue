<template>
    <div class="dui-descriptions">
        <table class="dui-descriptions__table" :cellspacing="spacing ? 8 : 0" cellpadding="0">
            <thead v-if="$slots['header'] || title">
                <tr class="dui-descriptions__row">
                    <th class="dui-descriptions__cell" :colspan="columnCount">
                        <div :class="{ 'dui-descriptions__item': !spacing }">
                            <slot name="header">
                                <div class="dui-descriptions__header">{{ title }}</div>
                            </slot>
                        </div>
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr class="dui-descriptions__row" v-for="(items, i) in fieldGroup" :key="i">
                    <template v-for="(item, n) in items" :key="n">
                        <td class="dui-descriptions__cell" :colspan="getColspan(items, n)">
                            <slot :name="item.field" :item="item">
                                <div class="dui-descriptions__item">
                                    <span class="dui-descriptions__item-label">
                                        {{ getFieldLabel(item) }}
                                    </span>
                                    <span class="dui-descriptions__item-content">
                                        {{ getFieldValue(item) }}
                                    </span>
                                </div>
                            </slot>
                        </td>
                    </template>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script lang="ts" generic="T extends object" setup>
import { computed } from 'vue'
import { getNestedValue, formatText } from '@/helpers/filters'
import type { CellField } from './types'

const props = withDefaults(defineProps<{
    title?: string
    data: Partial<T>
    cellFields: CellField<T>[]
    column?: number
    spacing?: boolean // 间距模式
}>(), {
    spacing: false
})

const columnCount = computed(() => props.column ?? (props.spacing ? 2 : 3))

const fieldGroup = computed(() => {
    return props.cellFields.reduce<CellField<T>[][]>((pre, cur) => {
        if (cur.show === undefined || cur.show) {
            const rows = pre[pre.length - 1] // 获取上一组元素
            if (rows) {
                const cell = rows[rows.length - 1] // 获取最后一个元素
                if (cell?.entireRow || cur.entireRow || rows.length === columnCount.value) {
                    pre[pre.length] = [cur]
                } else {
                    rows.push(cur)
                }
            } else {
                pre[0] = [cur]
            }
        }
        return pre
    }, [])
})

const getColspan = (items: CellField<T>[], index: number) => {
    return index === items.length - 1 ? columnCount.value - (items.length - 1) : 1
}

const getFieldLabel = ({ label }: CellField<T>) => {
    return typeof label === 'function' ? label() : label
}

const getFieldValue = (item: CellField<T>) => {
    const raw = getNestedValue(props.data, String(item.field))
    const value = item.formatValue ? item.formatValue() : raw

    if (item.decimal != null && typeof value === 'number') {
        return value.toFixed(item.decimal)
    }

    return formatText(value)
}
</script>

<style lang="less">
@import './index.less';
</style>