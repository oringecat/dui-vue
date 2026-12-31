import { computed } from 'vue'
import { createI18n } from 'vue-i18n'
import { Language } from '@/constants/common'
import { localData } from '@/stores/storage'
import plus from '@/utils/plus'
import zhCN from './zh-CN.json'
import enUS from './en-US.json'

const createI18nContext = () => {
    const loadedLocales = new Set<Language>()

    // 多语言映射
    const normalizeLocale = () => {
        const lang = localData.getValue('language')
        const locales = Object.values(Language)

        const exact = locales.find((locale) => locale === lang) // 完全匹配
        if (exact) return exact

        const base = lang.split('-')[0]
        const partial = locales.find((locale) => locale.split('-')[0] === base) // 部分匹配
        return partial ?? Language.EnUS
    }

    // 加载个性化语言
    const loadLocale = () => {
        const locale = i18n.global.locale.value

        if (loadedLocales.has(locale)) return
        loadedLocales.add(locale)

        plus.getLocalFileContent(`./locales/${locale}.json`).then((data) => {
            if (typeof data === 'object') {
                i18n.global.mergeLocaleMessage(locale, data)
            }
        })
    }

    const i18n = createI18n({
        legacy: false,
        missingWarn: false,
        fallbackWarn: false,
        locale: normalizeLocale(),
        fallbackLocale: Language.EnUS,
        messages: {
            [Language.ZhCN]: zhCN,
            [Language.EnUS]: enUS
        }
    })

    const setLocale = (locale: Language) => {
        i18n.global.locale.value = locale
        localData.setValue('language', locale)
        loadLocale()
    }

    loadLocale()

    return {
        i18n,
        setLocale
    }
}

export const { i18n, setLocale } = createI18nContext()

export const { t, te } = i18n.global

// 当前语言
export const locale = computed(() => i18n.global.locale.value)