<template>
    <pc-view class="g-order" v-loading="loading">
        <table class="g-order-table" cellspacing="0" cellpadding="0">
            <tbody v-for="(order, i) in dataList" :key="order.id">
                <tr class="g-order-table__head">
                    <td :colspan="hasRestAction ? 5 : 4">
                        <span>订单号：{{ order.orderNo }}</span>
                        <span>下单日期：{{ dayjs(order.orderTime).format('YYYY-MM-DD HH:mm:ss') }}</span>
                    </td>
                </tr>
                <tr v-for="(item, n) in order.items" :key="item.id">
                    <td>
                        <div class="g-order-goods">
                            <div class="g-order-goods__image">
                                <el-image :src="item.image.url" fit="cover" />
                            </div>
                            <div class="g-order-goods__info">
                                <dl>
                                    <dt>{{ item.title }}</dt>
                                    <dd>规格：{{ item.specs }}</dd>
                                    <dd v-if="item.code">编码：{{ item.code }}</dd>
                                    <dd v-if="item.isCustom">
                                        <el-tag type="warning">定制</el-tag>
                                    </dd>
                                </dl>
                            </div>
                            <div class="g-order-goods__total">
                                <app-amount :currency="order.currency" :value="item.price"
                                    :options="{ showSymbol: true }" />
                                <span>×{{ item.quantity }}</span>
                            </div>
                        </div>
                    </td>
                    <template v-if="n === 0">
                        <td :rowspan="order.items.length">
                            {{ order.userName }}
                        </td>
                        <td :rowspan="order.items.length">
                            {{ getOrderStatusLabel(order.orderStatus) }}
                        </td>
                        <td :rowspan="order.items.length">
                            <app-amount :currency="order.currency" :value="order.payAmount"
                                :options="{ showSymbol: true }" />
                        </td>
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
import { getOrderStatusLabel } from '@/constants/status'
import { createOrderList } from '@/services/api/order'
import { useDataTable } from '@/composables/datatable'
import { useAuthComponents } from '@/composables/auth-components'
import dayjs from 'dayjs'
import AppPagination from '@pc/components/ui/pagination/index.vue'
import AppAction from '@pc/components/ui/action/index.vue'
import AppAmount from '@/components/amount/index.vue'

const props = defineProps<{
    componentId: string
    queryParams: Partial<Order.OrderListRequest>
}>()

const { actionComponent, hasRestAction, getRestActions } = useAuthComponents({
    authCode: props.componentId
})

const { dataList, pageIndex, pageSize, pageTotal, toPage, updateItems } = useDataTable<Order.OrderListItem>({
    pageSize: 10
})

const { loading, fetch } = createOrderList({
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