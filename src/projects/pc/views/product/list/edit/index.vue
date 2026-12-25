<template>
    <app-dialog class="product-edit" :title="authTitle" :width="formData.categoryId ? 1000 : 'auto'"
        :loading="submitLoading" :show="show">
        <el-form class="el-form--vertical" :model="formData" label-width="auto" v-if="formData.categoryId">
            <el-form-item label="类目">
                <div class="g-flex">
                    <b>{{ categoryPath || '请选择' }}</b>
                    <el-button type="primary" @click="formData.categoryId = 0" link v-if="!formData.id">修改</el-button>
                </div>
            </el-form-item>
            <el-form-item label="商品标题">
                <el-input class="is-block" v-model="formData.title" placeholder="请输入" />
            </el-form-item>
            <el-form-item label="标签">
                <el-input-tag v-model="keywords" placeholder="请输入后按回车键" />
            </el-form-item>
            <el-form-item label="品牌">
                <app-brand-select ref="brandRef" v-model="formData.brandId" />
            </el-form-item>
            <el-form-item label="商品属性">
                <app-attribute v-model="formData.attrs" :category-id="formData.categoryId" />
            </el-form-item>
            <el-form-item label="销售单元">
                <div class="g-table">
                    <el-button type="primary" size="small" @click="openComponent('spu')">新增</el-button>
                    <table cellspacing="0" cellpadding="0" v-if="spuList.length">
                        <thead>
                            <tr>
                                <th>编码</th>
                                <th>名称</th>
                                <th>库存</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(spu, index) in spuList" :key="spu.id">
                                <td>{{ spu.code }}</td>
                                <td>{{ spu.spuName }}</td>
                                <td>{{spu.skus.reduce((total, sku) => total + sku.stock, 0)}}</td>
                                <td>
                                    <el-button size="small" @click="openComponent('spu', { spu })">编辑</el-button>
                                    <el-button size="small" type="danger" @click="onSpuDelete(index)">删除</el-button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </el-form-item>
            <el-form-item label="商品描述">
                <div class="g-wangeditor">
                    <Toolbar class="g-wangeditor__toolbar" :editor="editorRef" />
                    <Editor class="g-wangeditor__editor" v-model="formData.description" @onCreated="handleCreated" />
                </div>
            </el-form-item>
        </el-form>
        <div class="product-edit__cascader" v-show="!formData.categoryId">
            <h4>已选：{{ categoryPath || '请选择' }}</h4>
            <el-cascader-panel ref="cascaderRef" v-model="cascaderValue" :options="categoryList"
                :props="{ label: 'categoryName', value: 'id', emitPath: false }" />
        </div>
        <template #footer>
            <el-button type="primary" :disabled="failed || loading" @click="onSubmit"
                v-if="formData.categoryId">提交</el-button>
            <el-button type="primary" :disabled="!cascaderValue || loading" @click="onConfirm" v-else>确定</el-button>
        </template>
        <component :is="components[componentId]" v-bind="{ categoryId: formData.categoryId, ...componentProps }"
            @closed="closeComponent" />
    </app-dialog>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, onBeforeUnmount, defineAsyncComponent, type Component } from 'vue'
import { ElMessage, ElMessageBox, type CascaderPanelInstance } from 'element-plus'
import { buildTree } from '@/helpers/filters'
import { useComponent } from '@/composables/component'
import { createCategoryList, createProductDetail, createProductUpdate, createProductSpuList } from '@/services/api/product'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import '@wangeditor/editor/dist/css/style.css'
import AppDialog from '@pc/components/ui/dialog/index.vue'
import AppBrandSelect from '@pc/components/business/brand-select/index.vue'
import AppAttribute from './attribute/index.vue'

const props = defineProps<{
    authTitle: string
    record?: Product.ProductListItem
}>()

const components: Record<string, Component> = {
    spu: defineAsyncComponent(() => import('./spu/index.vue'))
}

const { componentId, componentProps, openComponent, closeComponent } = useComponent()

const show = ref(true)
const categoryList = ref<Product.CategoryItem[]>([])
const spuList = ref<Product.ProductSpuItem[]>([])

const cascaderRef = ref<CascaderPanelInstance>()
const cascaderValue = ref(props.record?.categoryId)
const brandRef = ref()
const editorRef = ref()

const handleCreated = (editor: unknown) => {
    editorRef.value = editor
}

const formData = ref<Partial<Product.ProductDetail>>({
    id: props.record?.id,
    categoryId: cascaderValue.value,
    shopId: 0,
    attrs: []
})

// 关键字
const keywords = computed({
    get: () => formData.value.tags ? formData.value.tags.split(',') : [],
    set: (val) => formData.value.tags = val.join(',')
})

const loading = computed(() => categoryLoading.value || detailLoading.value || spuLoading.value)

const { loading: categoryLoading } = createCategoryList({
    onSuccess: (res) => {
        categoryList.value = buildTree(res.data, 'id', 'parentId', (node) => node.parentId === 0)
    }
})

const categoryPath = computed(() => {
    const [node] = cascaderRef.value?.checkedNodes ?? []
    const labels = node?.pathLabels ?? []
    return labels.join(' / ')
})

const { loading: detailLoading, rawFetch: getProductDetail, failed } = createProductDetail()

const { loading: spuLoading, rawFetch: getProductSpuList } = createProductSpuList()

const { loading: submitLoading, rawFetch: updateProduct } = createProductUpdate()

const onSpuDelete = (index: number) => {
    ElMessageBox.confirm('该操作无法撤销，确认要删除吗？', '注意', {
        type: 'warning'
    }).then(() => {
        spuList.value.splice(index, 1)
    })
}

const onSubmit = async () => {
    try {
        await updateProduct(formData.value)
        show.value = false
    } catch (err) {
        ElMessage.error(String(err))
    }
}

const onConfirm = () => {
    formData.value.attrs = []
    formData.value.categoryId = cascaderValue.value
}

onMounted(() => {
    if (props.record) {
        Promise.all([
            getProductDetail({ id: props.record.id }),
            getProductSpuList({ productId: props.record.id })
        ]).then(([detailRes, spuRes]) => {
            formData.value = detailRes.data
            cascaderValue.value = detailRes.data.categoryId
            spuList.value = spuRes.data
            brandRef.value.onReset(detailRes.data.brandId)
        }).catch((err) => {
            ElMessage.error(err)
        })
    }
})

onBeforeUnmount(() => {
    editorRef.value?.destroy()
})
</script>

<style lang="less">
@import './index.less';
</style>