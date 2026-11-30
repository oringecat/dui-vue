<template>
    <pc-view>
        <template #header>
            <app-filter :options="filterOptions" @submit="loadData(1)" />
        </template>
        <app-table :data="dataList" :columns="tableColumns" :context-menus="contextMenus" :loading="loading"
            @refresh="loadData(pageIndex)">
            <template #toolbar>
                <app-action :actions="getActions('admin-list-add')" />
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
import { createAdminList } from '@/services/api/user'
import { enableStatusOptions, getEnableStatusLabel } from '@/constants/status'
import { useDataTable, useDataFilter } from '@/composables/datatable'
import { useAuthComponents } from '@/composables/auth-components'
import type { TableColumn } from '@pc/components/ui/column-setting'
import dayjs from 'dayjs'
import AppTable from '@pc/components/ui/table/index.vue'
import AppFilter from '@pc/components/ui/form-filter/index.vue'
import AppPagination from '@pc/components/ui/pagination/index.vue'
import AppAction from '@pc/components/ui/action/index.vue'

const { actionComponent, contextMenus, getActions, getRestActions } = useAuthComponents<User.AdminListItem>()

const { dataList, pageIndex, pageSize, pageTotal, goToPage, updateItems } = useDataTable<User.AdminListItem>()

const { loading, fetch } = createAdminList({
    data: {
        pageSize: pageSize.value,
        pageIndex: pageIndex.value
    },
    onSuccess: (res) => {
        updateItems(res.data, res.total)
    }
})

const tableColumns: TableColumn<User.AdminListItem>[] = [
    { field: 'id', label: 'ID' },
    { field: 'userName', label: '用户名' },
    { field: 'realName', label: '姓名' },
    { field: 'status', label: '状态', formatValue: (row) => getEnableStatusLabel(row.status) },
    { field: 'loginCount', label: '登录次数' },
    { field: 'loginIp', label: '登录IP' },
    { field: 'loginTime', label: '登录时间', formatValue: (row) => dayjs(row.loginTime).format('YYYY-MM-DD HH:mm:ss') },
    { field: 'action', label: '操作', fixed: 'right', width: 180 }
]

const { filterOptions, queryParams } = useDataFilter<User.AdminListRequest>({
    filters: [
        {
            field: 'status',
            label: '状态',
            options: () => enableStatusOptions
        },
        {
            field: 'userName',
            label: '用户名'
        }
    ],
    buttons: [
        { label: '查询' },
        { label: '重置', reset: true }
    ]
})

const loadData = (page = 0) => {
    if (goToPage(page)) {
        fetch({
            pageIndex: pageIndex.value,
            pageSize: pageSize.value,
            ...queryParams.value
        })
    }
}
</script>