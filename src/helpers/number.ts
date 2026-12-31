import { emptyText } from '@/constants/common'
import { currencyLocales } from '@/constants/currency'

// 缓存金额格式化实例
const amountFormatters = new Map<string, Intl.NumberFormat>()

/**
 * 金额格式化
 * @param currency 币种
 * @param value 
 * @param options 
 * @returns 
 */
export function formatAmount(currency: string, value: number, options: { digits?: number, showSymbol?: boolean, showSign?: boolean } = {}) {
    const result = {
        sign: '',
        symbol: '',
        value: emptyText,
        toString() {
            return this.sign + this.symbol + this.value
        }
    }

    if (!Number.isFinite(value)) return result

    const amount = Math.abs(value)
    const { locale, symbol = '', digits: currencyDigits } = currencyLocales[currency] ?? {}
    const { digits = currencyDigits ?? 2, showSymbol = false, showSign = false } = options

    result.sign = value < 0 ? '-' : showSign ? '+' : ''
    result.symbol = showSymbol ? symbol : ''
    result.value = amount.toFixed(digits)

    if (locale) {
        const key = JSON.stringify([locale, digits])
        let fmt = amountFormatters.get(key)

        if (!fmt) {
            // https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat
            fmt = new Intl.NumberFormat(locale, {
                minimumFractionDigits: digits,
                maximumFractionDigits: digits
            })
            amountFormatters.set(key, fmt)
        }

        result.value = fmt.format(amount)
    }

    return result
}

export function formatNumber(value: number) {
    return {
        toString: () => value,
    }
}