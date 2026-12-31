<template>
    <pc-view flex>
        <template #header>
            <app-filter :options="filterOptions" :rules="filterRules" @submit="onSearch">
                <template #startTime-endTime="{ item }">
                    <el-form-item :label="item.label" prop="date">
                        <el-date-picker type="daterange" v-model="dateValue" value-format="YYYY-MM-DD"
                            start-placeholder="开始日期" end-placeholder="结束日期" />
                    </el-form-item>
                </template>
            </app-filter>
        </template>
        <el-tabs type="border-card" v-model="componentId" v-if="viewComponents.length">
            <el-tab-pane v-for="{ code, title } in viewComponents" :key="code" :label="title"
                :name="code"></el-tab-pane>
            <component ref="componentRef" :is="activeComponent" v-bind="{ componentId, queryParams }"
                v-if="activeComponent" />
        </el-tabs>
    </pc-view>
</template>

<script lang="ts" setup>
import { shallowRef, computed, defineAsyncComponent } from 'vue'
import { type FormRules } from 'element-plus'
import { OrderStatus, orderStatusOptions, payStatusOptions } from '@/constants/status'
import { useDataFilter } from '@/composables/datatable'
import { useAuthComponents } from '@/composables/auth-components'
import AppFilter from '@pc/components/ui/form-filter/index.vue'

const { viewComponents } = useAuthComponents()

const componentRef = shallowRef()
const componentId = shallowRef(viewComponents[0]?.code)

const activeComponent = computed(() => {
    const item = viewComponents.find(({ code }) => code === componentId.value)
    return item?.component ? defineAsyncComponent(item.component) : null
})

const dateValue = shallowRef<string[]>()

// 表单验证规则
const filterRules: FormRules = {
    date: [{
        required: true,
        validator: () => dateValue.value?.length === 2
    }]
}

const { filterOptions, queryParams } = useDataFilter<Order.OrderListRequest>({
    filters: [
        {
            field: 'orderNo',
            label: '订单号'
        },
        {
            field: 'payStatus',
            label: '付款状态',
            options: () => payStatusOptions.value
        },
        {
            field: 'orderStatus',
            label: '订单状态',
            options: () => orderStatusOptions.value
        },
        {
            field: ['startTime', 'endTime'],
            label: '日期',
            visibility: (qs) => qs.orderStatus === OrderStatus.Completed
        },
    ],
    buttons: [
        { label: '查询', resolveParams: (qs) => buildQueryParams(qs) },
        { label: '重置', resolveParams: (qs) => buildQueryParams(qs), reset: true }
    ]
})

const buildQueryParams = (qs: Partial<Order.OrderListRequest>) => {
    if (qs.orderStatus === OrderStatus.Completed) {
        const [startTime, endTime] = dateValue.value || []
        qs.startTime = startTime
        qs.endTime = endTime
    } else {
        dateValue.value = []
    }
    return qs
}

const onSearch = () => {
    componentRef.value.query?.()
}
</script>