declare namespace Order {
    interface OrderListRequest {
        pageIndex: number;
        pageSize: number;
        orderNo?: string;
        userName?: string;
        orderStatus?: number;
        payStatus?: number;
        startTime?: string;
        endTime?: string;
    }

    interface OrderListItem {
        id: number;
        userName: string;
        orderNo: string;
        orderType: number;
        orderStatus: number;
        payStatus: number;
        afterSaleStatus: number;
        currency: string;
        payAmount: number;
        orderTime: number;
        items: OrderItem[];
    }

    interface OrderItem {
        id: number;
        itemNo: string;
        title: string;
        image: Common.UploadFile;
        specs: string;
        code: string;
        price: number;
        amount: number;
        quantity: number;
        isCustom: boolean; // 是否定制
    }

    /** 订单详情 */
    interface OrderDetail {
        id: number;
        userId: number;
        userName: string;
        orderNo: string;
        orderType: number;
        orderStatus: number;
        payStatus: number;
        afterSaleStatus: number;
        currency: string;
        totalAmount: number; // 总金额
        freightAmount: number; // 运费
        discountAmount: number; // 优惠
        payAmount: number; // 应付金额
        paidAmount: number; // 实付金额
        closeReason:string; // 关闭原因
        orderTime: number; // 下单时间
        payTime: number; // 支付时间
        shipTime: number; // 发货时间
        receiveTime: number; // 收货时间
        expireTime: number; // 失效时间
        cancelTime: number; // 取消时间
        items: OrderItem[];
    }
}