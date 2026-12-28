import { AuthType, type AuthRoute } from './types'

const Page = () => import('@pc/components/layouts/page/index.vue')

export function getAuthRoutes(authCodes?: string[]) {
    const authRoutes: AuthRoute[] = [
        {
            code: 'config',
            title: '基础配置',
            authType: AuthType.Route,
            url: '/config',
            component: Page,
            icon: 'Operation',
            children: [
                {
                    code: 'attribute-list',
                    title: '属性模板',
                    authType: AuthType.Route,
                    url: '/attribute/list',
                    component: () => import('@pc/views/attribute/list/index.vue'),
                    children: [
                        {
                            code: 'attribute-list-add',
                            title: '新增',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/attribute/list/edit/index.vue'),
                            icon: 'Plus'
                        },
                        {
                            code: 'attribute-list-modify',
                            title: '修改',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/attribute/list/edit/index.vue'),
                            icon: 'Edit'
                        }
                    ]
                }
            ]
        },
        {
            code: 'order',
            title: '订单管理',
            authType: AuthType.Route,
            url: '/order',
            component: Page,
            icon: 'List',
            children: [
                {
                    code: 'order-list',
                    title: '平台订单',
                    authType: AuthType.Route,
                    url: '/order/list',
                    component: () => import('@pc/views/order/index.vue'),
                    children: [
                        {
                            code: 'order-list-tb',
                            title: '淘宝',
                            authType: AuthType.Component,
                            component: () => import('@pc/views/order/list/index.vue'),
                            children: [
                                {
                                    code: 'order-list-tb-details',
                                    title: '详情',
                                    authType: AuthType.Action,
                                    component: () => import('@pc/views/order/details/index.vue'),
                                    icon: 'Search'
                                },
                                {
                                    code: 'order-list-tb-ship',
                                    title: '发货',
                                    authType: AuthType.Action,
                                    component: () => import('@pc/views/order/ship/index.vue'),
                                    icon: 'Van'
                                }
                            ]
                        },
                        {
                            code: 'order-list-jd',
                            title: '京东',
                            authType: AuthType.Component,
                            component: () => import('@pc/views/order/list/index.vue')
                        },
                        {
                            code: 'order-list-wx',
                            title: '微信',
                            authType: AuthType.Component,
                            component: () => import('@pc/views/order/list/index.vue')
                        }
                    ]
                }
            ]
        },
        {
            code: 'product',
            title: '商品管理',
            authType: AuthType.Route,
            url: '/product',
            component: Page,
            icon: 'Shop',
            children: [
                {
                    code: 'product-list',
                    title: '商品列表',
                    authType: AuthType.Route,
                    url: '/product/list',
                    component: () => import('@pc/views/product/list/index.vue'),
                    children: [
                        {
                            code: 'product-list-add',
                            title: '新增',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/product/list/edit/index.vue'),
                            icon: 'Plus'
                        },
                        {
                            code: 'product-list-shelve',
                            title: '上架',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/product/list/shelve/index.vue'),
                            icon: 'Sell'
                        },
                        {
                            code: 'product-list-unshelve',
                            title: '下架',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/product/list/shelve/index.vue'),
                            icon: 'SoldOut'
                        },
                        {
                            code: 'product-list-modify',
                            title: '修改',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/product/list/edit/index.vue'),
                            icon: 'Edit'
                        },
                        {
                            code: 'product-list-delete',
                            title: '删除',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/product/list/delete/index.vue'),
                            icon: 'Delete'
                        }
                    ]
                },
                {
                    code: 'product-category',
                    title: '商品类目',
                    authType: AuthType.Route,
                    url: '/product/category',
                    component: () => import('@pc/views/product/category/index.vue'),
                    children: [
                        {
                            code: 'product-category-add',
                            title: '新增',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/product/category/edit/index.vue'),
                            icon: 'Plus'
                        },
                        {
                            code: 'product-category-modify',
                            title: '修改',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/product/category/edit/index.vue'),
                            icon: 'Edit'
                        }
                    ]
                }
            ]
        },
        {
            code: 'game',
            title: '橘猫游戏',
            authType: AuthType.Route,
            url: '/game',
            component: Page,
            icon: 'SwitchFilled',
            children: [
                {
                    code: 'game-list',
                    title: '游戏列表',
                    authType: AuthType.Route,
                    url: '/game/list',
                    component: () => import('@pc/views/game/list/index.vue')
                }
            ]
        },
        {
            code: 'user',
            title: '用户管理',
            authType: AuthType.Route,
            url: '/user',
            component: Page,
            icon: 'UserFilled',
            children: [
                {
                    code: 'user-list',
                    title: '用户列表',
                    authType: AuthType.Route,
                    url: '/user/list',
                    component: () => import('@pc/views/user/list/index.vue'),
                    children: [
                        {
                            code: 'user-list-details',
                            title: '详情',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/user/list/details/index.vue'),
                            icon: 'Search'
                        },
                        {
                            code: 'user-list-modify',
                            title: '修改',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/user/list/edit/index.vue'),
                            icon: 'Edit'
                        }
                    ]
                },
                {
                    code: 'user-role',
                    title: '用户角色',
                    authType: AuthType.Route,
                    url: '/user/role',
                    component: () => import('@pc/views/user/role/index.vue'),
                    children: [
                        {
                            code: 'user-role-add',
                            title: '新增',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/user/role/edit/index.vue'),
                            icon: 'Plus'
                        },
                        {
                            code: 'user-role-details',
                            title: '详情',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/user/role/details/index.vue'),
                            icon: 'Search'
                        },
                        {
                            code: 'user-role-modify',
                            title: '修改',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/user/role/edit/index.vue'),
                            icon: 'Edit'
                        },
                        {
                            code: 'user-role-status',
                            title: '状态',
                            authType: AuthType.Action,
                            icon: 'SwitchButton'
                        }
                    ]
                }
            ]
        },
        {
            code: 'admin',
            title: '管理员管理',
            authType: AuthType.Route,
            url: '/admin',
            component: Page,
            icon: 'Promotion',
            children: [
                {
                    code: 'admin-list',
                    title: '管理员列表',
                    authType: AuthType.Route,
                    url: '/admin/list',
                    component: () => import('@pc/views/admin/list/index.vue'),
                    children: [{
                            code: 'admin-list-add',
                            title: '新增',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/admin/list/edit/index.vue'),
                            icon: 'Plus'
                        },
                        {
                            code: 'admin-list-details',
                            title: '详情',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/admin/list/details/index.vue'),
                            icon: 'Search'
                        },
                        {
                            code: 'admin-list-modify',
                            title: '修改',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/admin/list/edit/index.vue'),
                            icon: 'Edit'
                        }
                    ]
                },
                {
                    code: 'admin-role',
                    title: '管理员角色',
                    authType: AuthType.Route,
                    url: '/admin/role',
                    component: () => import('@pc/views/admin/role/index.vue'),
                    children: [
                        {
                            code: 'admin-role-add',
                            title: '新增',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/admin/role/edit/index.vue'),
                            icon: 'Plus'
                        },
                        {
                            code: 'admin-role-details',
                            title: '详情',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/admin/role/details/index.vue'),
                            icon: 'Search'
                        },
                        {
                            code: 'admin-role-modify',
                            title: '修改',
                            authType: AuthType.Action,
                            component: () => import('@pc/views/admin/role/edit/index.vue'),
                            icon: 'Edit'
                        },
                        {
                            code: 'admin-role-status',
                            title: '状态',
                            authType: AuthType.Action,
                            icon: 'SwitchButton'
                        }
                    ]
                }
            ]
        }
    ]

    // 过滤权限路由
    const filterAuthRoutes = (data: AuthRoute[]) => data.reduce<AuthRoute[]>((result, route) => {
        const hasAuth = authCodes?.some((code) => code === route.code)
        if (hasAuth) {
            const children = route.children ? filterAuthRoutes(route.children) : []
            result.push({ ...route, children })
        }
        return result
    }, [])

    return authCodes ? filterAuthRoutes(authRoutes) : authRoutes
}