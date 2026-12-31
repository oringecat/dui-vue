import type { MockMethod } from 'vite-plugin-mock'
import { mockResponse, randomInt, serviceConfig } from './mock-utils'

export default [
    {
        url: serviceConfig.apiUrl + '/order/list',
        method: 'get',
        rawResponse: (req, res) => {
            mockResponse(res, {
                code: 200,
                message: 'ok',
                data: Array.from({ length: 20 }, (_, i): Order.OrderListItem => {
                    const items: Order.OrderItem[] = Array.from({ length: randomInt(1, 3) }, (_, j) => {
                        const quantity = randomInt(1, 3)
                        const price = randomInt(100, 10000)
                        const productId = 1000 + (i + j) % 20
                        return {
                            id: 2000 + i * 10 + j,
                            itemNo: String(Math.floor(10000000000 + Math.random() * 90000000000)),
                            title: '@ctitle(10,20)',
                            image: {
                                name: `product${productId}.png`,
                                url: `https://picsum.photos/seed/product${productId}`,
                                width: 300,
                                height: 300
                            },
                            specs: '极光蓝-256GB',
                            code: `SKU-${productId}-01`,
                            price,
                            amount: price * quantity,
                            quantity,
                            isCustom: Math.random() < 0.5
                        }
                    })
                    return {
                        id: 1000 + i,
                        userName: `用户${i + 1}`,
                        orderNo: String(Math.floor(1000000000 + Math.random() * 9000000000)), // 随机订单号
                        orderType: randomInt(1, 3),
                        orderStatus: randomInt(0, 6),
                        payStatus: randomInt(0, 3),
                        afterSaleStatus: randomInt(0, 8),
                        currency: i % 2 ? 'USD' : 'CNY',
                        payAmount: items.reduce((total, item) => total + item.amount, 0),
                        orderTime: Date.now() - Math.floor(Math.random() * 90 * 24 * 60 * 60 * 1000),
                        items
                    }
                }),
                total: 200
            })
        }
    }
] as MockMethod[]