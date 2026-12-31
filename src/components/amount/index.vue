<template>
    <span class="dui-amount" :data-currency="currency">
        <span class="dui-amount__sign" v-if="amount.sign">{{ amount.sign }}</span>
        <span class="dui-amount__symbol" v-if="amount.symbol">{{ amount.symbol }}</span>
        <span class="dui-amount__value">{{ amount.value }}</span>
    </span>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { formatAmount } from '@/helpers/number'

const props = defineProps<{
    currency: string
    value: number
    options?: {
        digits?: number
        showSymbol?: boolean
        showSign?: boolean
    }
}>()

const amount = computed(() => formatAmount(props.currency, props.value, props.options))
</script>

<style lang="less">
@import './index.less';
</style>