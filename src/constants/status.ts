import { createOptions } from '@/helpers/options'

export enum EnableStatus {
    Disabled = 0, // 停用
    Enabled = 1 // 启用
}

export const { options: enableStatusOptions, getLabel: getEnableStatusLabel } = createOptions<EnableStatus>([
    { label: 'common.enableStatus.enabled', value: EnableStatus.Enabled },
    { label: 'common.enableStatus.disabled', value: EnableStatus.Disabled }
])

export enum ShelfStatus {
    Down = 0, // 下架
    Up = 1 // 上架
}

export const { options: shelfStatusOptions, getLabel: getShelfStatusLabel } = createOptions<ShelfStatus>([
    { label: 'common.shelfStatus.up', value: ShelfStatus.Up },
    { label: 'common.shelfStatus.down', value: ShelfStatus.Down }
])

export enum PayStatus {
    Unpaid = 0, // 待付款
    Paying = 1, // 付款中
    Paid = 2, // 已付款
    PayFailed = 3 // 付款失败
}

export const { options: payStatusOptions, getLabel: getPayStatusLabel } = createOptions<PayStatus>([
    { label: '待付款', value: PayStatus.Unpaid },
    { label: '付款中', value: PayStatus.Paying },
    { label: '已付款', value: PayStatus.Paid },
    { label: '付款失败', value: PayStatus.PayFailed }
])

export enum OrderStatus {
    Auditing = 0, // 审核中
    Rejected = 1, // 审核未通过
    PendingShipment = 2, // 待发货
    PartiallyShipped = 3, // 部分发货
    Shipped = 4, // 已发货
    Cancelled = 5, // 已取消
    Completed = 6, // 已完成
    Closed = 7 // 已关闭
}

export const { options: orderStatusOptions, getLabel: getOrderStatusLabel } = createOptions<OrderStatus>([
    { label: '审核中', value: OrderStatus.Auditing, visible: false },
    { label: '审核未通过', value: OrderStatus.Rejected, visible: false },
    { label: '待发货', value: OrderStatus.PendingShipment },
    { label: '部分发货', value: OrderStatus.PartiallyShipped },
    { label: '已发货', value: OrderStatus.Shipped },
    { label: '已取消', value: OrderStatus.Cancelled },
    { label: '已完成', value: OrderStatus.Completed },
    { label: '已关闭', value: OrderStatus.Closed }
])

export enum AfterSaleType {
    RefundOnly = 1, // 仅退款
    ReturnRefund = 2, // 退货退款
    Exchange = 3 // 换货
}

export const { options: afterSaleTypeOptions, getLabel: getAfterSaleTypeLabel } = createOptions<AfterSaleType>([
    { label: '仅退款', value: AfterSaleType.RefundOnly },
    { label: '退货退款', value: AfterSaleType.ReturnRefund },
    { label: '换货', value: AfterSaleType.Exchange }
])

export enum AfterSaleStatus {
    Pending = 0, // 待处理
    Rejected = 1, // 已拒绝
    PendingReturn = 2, // 待退货
    Returned = 3, // 已退货
    Refunding = 4, // 退款中
    RefundFailed = 5, // 退款失败
    Refunded = 6, // 退款成功
    Cancelled = 7, // 已撤销
    Closed = 8 // 超时关闭
}

export const { options: afterSaleStatusOptions, getLabel: getAfterSaleStatusLabel } = createOptions<AfterSaleStatus>([
    { label: '待处理', value: AfterSaleStatus.Pending },
    { label: '已拒绝', value: AfterSaleStatus.Rejected },
    { label: '待退货', value: AfterSaleStatus.PendingReturn },
    { label: '已退货', value: AfterSaleStatus.Returned },
    { label: '退款中', value: AfterSaleStatus.Refunding, visible: false },
    { label: '退款失败', value: AfterSaleStatus.RefundFailed, visible: false },
    { label: '退款成功', value: AfterSaleStatus.Refunded },
    { label: '已撤销', value: AfterSaleStatus.Cancelled },
    { label: '超时关闭', value: AfterSaleStatus.Closed }
])