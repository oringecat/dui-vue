<template>
    <pc-view class="g-order" v-loading="loading">
        <table class="g-order-table" cellspacing="0" cellpadding="0">
            <tbody v-for="(order, i) in dataList" :key="order.id">
                <tr class="g-order-table__head">
                    <td :colspan="hasRestAction ? 7 : 6">
                        <span>订单号：{{ order.orderNo }}</span>
                        <span>下单日期：{{ dayjs(order.orderTime).format('YYYY-MM-DD HH:mm:ss') }}</span>
                    </td>
                </tr>
                <tr class="g-order-table__row" v-for="(item, n) in order.items" :key="item.id">
                    <td>
                        <div class="">
                            <el-image :src="item.image.url" fit="cover" />
                            <ul>
                                <li>{{ item.title }}</li>
                                <li>{{ item.specs }}</li>
                                <li>{{ item.code }}</li>
                            </ul>
                        </div>
                    </td>
                    <td>{{ formatNumber(item.price) }}</td>
                    <td>{{ item.quantity }}</td>
                    <template v-if="n === 0">
                        <td :rowspan="order.items.length">{{ order.userName }}</td>
                        <td :rowspan="order.items.length">{{ order.status }}</td>
                        <td :rowspan="order.items.length">{{ formatNumber(order.payAmount) }}</td>
                        <td :rowspan="order.items.length" v-if="hasRestAction">
                            <app-action type="link" :actions="getRestActions(order, i)" />
                        </td>
                    </template>
                </tr>
                <tr class="g-order-table__gap" v-if="i < dataList.length - 1"></tr>
            </tbody>
        </table>
        <template #footer>
            <app-pagination :total="pageTotal" v-model:page-size="pageSize" v-model:current-page="pageIndex"
                @change="loadData" />
        </template>
        <component :is="actionComponent" v-if="actionComponent" />
    </pc-view>
</template>

<script lang="ts" setup>
import { formatNumber } from '@/helpers/number'
import { createOrderList } from '@/services/api/order'
import { useDataTable } from '@/composables/datatable'
import { useAuthComponents } from '@/composables/auth-components'
import dayjs from 'dayjs'
import AppPagination from '@pc/components/ui/pagination/index.vue'
import AppAction from '@pc/components/ui/action/index.vue'

const props = defineProps<{
    componentId: string
    queryParams: Partial<Order.OrderListRequest>
}>()

const { actionComponent, hasRestAction, getRestActions } = useAuthComponents({
    authCode: props.componentId
})

const { dataList, pageIndex, pageSize, pageTotal, toPage, updateItems } = useDataTable<Order.OrderListItem>()

const { loading, fetch } = createOrderList({
    manual: true,
    data: {
        pageSize: pageSize.value,
        pageIndex: pageIndex.value
    },
    onSuccess: (res) => {
        updateItems(res.data, res.total)
    }
})

const loadData = (page = 0) => {
    if (toPage(page)) {
        fetch({
            pageIndex: pageIndex.value,
            pageSize: pageSize.value,
            ...props.queryParams
        })
    }
}

defineExpose({
    query: () => loadData(1)
})
</script>