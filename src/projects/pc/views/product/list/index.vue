<template>
    <pc-view>
        <template #header>
            <app-filter :options="filterOptions" @submit="loadData(1)" />
        </template>
        <app-table :data="dataList" :columns="tableColumns" :context-menus="contextMenus" :loading="loading"
            @refresh="loadData(pageIndex)">
            <template #toolbar>
                <app-action :actions="getActions('product-list-add')" />
            </template>
            <template #action="{ row, index }">
                <app-action type="link" :actions="getRestActions(row, index)" />
            </template>
            <template #footer>
                <app-pagination :total="pageTotal" v-model:page-size="pageSize" v-model:current-page="pageIndex"
                    @change="loadData" />
            </template>
        </app-table>
        <component :is="actionComponent" v-if="actionComponent" />
    </pc-view>
</template>

<script lang="ts" setup>
import { ShelfStatus, shelfStatusOptions, getShelfStatusLabel } from '@/constants/status'
import { createProductList } from '@/services/api/product'
import { useDataTable, useDataFilter } from '@/composables/datatable'
import { useAuthComponents } from '@/composables/auth-components'
import type { TableColumn } from '@pc/components/ui/column-setting'
import dayjs from 'dayjs'
import AppTable from '@pc/components/ui/table/index.vue'
import AppFilter from '@pc/components/ui/form-filter/index.vue'
import AppPagination from '@pc/components/ui/pagination/index.vue'
import AppAction from '@pc/components/ui/action/index.vue'

const { actionComponent, contextMenus, getActions, getRestActions } = useAuthComponents<Product.ProductListItem>({
    rowActions: {
        'product-list-shelve': { visibility: (row) => row.status === ShelfStatus.Down },
        'product-list-unshelve': { visibility: (row) => row.status === ShelfStatus.Up },
        'product-list-delete': { disabled: (row) => row.status === ShelfStatus.Up }
    }
})

const { dataList, pageIndex, pageSize, pageTotal, toPage, updateItems } = useDataTable<Product.ProductListItem>()

const { loading, fetch } = createProductList({
    data: {
        pageSize: pageSize.value,
        pageIndex: pageIndex.value
    },
    onSuccess: (res) => {
        updateItems(res.data, res.total)
    }
})

const tableColumns: TableColumn<Product.ProductListItem>[] = [
    { field: 'id', label: 'ID' },
    { field: 'title', label: '标题' },
    { field: 'status', label: '状态', formatValue: (row) => getShelfStatusLabel(row.status) },
    { field: 'createTime', label: '更新', formatValue: (row) => dayjs(row.createTime).format('YYYY-MM-DD HH:mm:ss') },
    { field: 'action', label: '操作', fixed: 'right', width: 180 }
]

const { filterOptions, queryParams } = useDataFilter<Product.ProductListRequest>({
    filters: [
        {
            field: 'title',
            label: '标题'
        },
        {
            field: 'categoryId',
            label: '类目'
        },
        {
            field: 'status',
            label: '状态',
            options: () => shelfStatusOptions.value
        }
    ],
    buttons: [
        { label: '查询' },
        { label: '重置', reset: true }
    ]
})

const loadData = (page = 0) => {
    if (toPage(page)) {
        fetch({
            pageIndex: pageIndex.value,
            pageSize: pageSize.value,
            ...queryParams.value
        })
    }
}
</script>