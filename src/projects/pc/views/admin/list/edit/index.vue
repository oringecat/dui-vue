<template>
    <app-dialog :title="authTitle" :width="800" :show="show">
        <el-form class="el-form--horizontal" :model="formData" label-width="auto">
            <el-form-item label="用户名">
                <el-input v-model="formData.userName" placeholder="请输入" />
            </el-form-item>
            <el-form-item label="密码">
                <el-input type="password" v-model="formData.password" placeholder="请输入" />
            </el-form-item>
            <el-form-item label="姓名">
                <el-input v-model="formData.realName" placeholder="请输入" />
            </el-form-item>
            <el-form-item label="角色">
                <el-select v-model="formData.roleId" placeholder="请选择">
                    <template v-for="role in roleList" :key="role.id">
                        <el-option :label="role.roleName" :value="role.id" />
                    </template>
                </el-select>
            </el-form-item>
            <el-form-item label="手机">
                <el-input v-model="formData.phone" placeholder="请输入" />
            </el-form-item>
            <el-form-item label="邮箱">
                <el-input v-model="formData.email" placeholder="请输入" />
            </el-form-item>
            <el-form-item class="el-form-item--row" label="备注">
                <el-input type="textarea" v-model="formData.remark" :rows="3" placeholder="请输入" />
            </el-form-item>
        </el-form>
        <template #footer>
            <el-button type="primary" :disabled="loading">提交</el-button>
        </template>
    </app-dialog>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { createAdminDetail } from '@/services/api/user'
import { createAdminRoleList } from '@/services/api/user'
import AppDialog from '@pc/components/ui/dialog/index.vue'

const props = defineProps<{
    authTitle: string
    record?: User.AdminListItem
}>()

const show = ref(true)
const roleList = ref<User.AdminRoleItem[]>([])
const formData = ref<Partial<User.AdminDetail>>({})

const { loading, rawFetch } = createAdminDetail()

createAdminRoleList({
    onSuccess: (res) => {
        roleList.value = res.data
    }
})

onMounted(() => {
    if (props.record) {
        rawFetch({
            id: props.record.id
        }).then((res) => {
            formData.value = res.data
        })
    }
})
</script>