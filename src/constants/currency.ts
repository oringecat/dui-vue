// 币种映射
export const currencyLocales: Readonly<Record<string, { locale: string, symbol: string, digits: number }>> = {
    CNY: { locale: 'zh-CN', symbol: '¥', digits: 2 },
    USD: { locale: 'en-US', symbol: '$', digits: 2 },
    JPY: { locale: 'ja-JP', symbol: '¥', digits: 0 },
}