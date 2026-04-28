import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import id from './locales/id.json'
import ja from './locales/ja.json'

const i18n = createI18n({
    legacy: false,
    locale: localStorage.getItem('lang') || 'en',
    fallbackLocale: 'en',
    messages: {
        en,
        id,
        ja
    }
})

export default i18n
