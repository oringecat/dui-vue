<template>
    <app-dialog :title="authTitle" :width="800" :show="show">
        <app-descriptions :data="detail ?? record" :cell-fields="cellFields" v-loading="loading" />
    </app-dialog>
</template>

<script lang="ts" setup>
import { shallowRef } from 'vue'
import type { CellField } from '@/components/descriptions/types'
import { createAdminDetail } from '@/services/api/user'
import AppDialog from '@pc/components/ui/dialog/index.vue'
import AppDescriptions from '@/components/descriptions/index.vue'

const props = defineProps<{
    authTitle: string
    record: User.AdminListItem
}>()

const show = shallowRef(true)
const detail = shallowRef<User.AdminDetail>()

const cellFields: CellField<User.AdminDetail>[] = [
    { field: 'userName', label: '用户名' },
    { field: 'realName', label: '姓名' },
    { field: 'roleName', label: '角色' },
    { field: 'phone', label: '手机' },
    { field: 'email', label: '邮箱' },
    { field: 'loginIp', label: '登录IP' },
    { field: 'loginTime', label: '登录时间' },
    { field: 'remark', label: '备注' }
]

const { loading } = createAdminDetail({
    data: {
        id: props.record.id
    },
    onSuccess: (res) => {
        detail.value = res.data
    }
})
</script>