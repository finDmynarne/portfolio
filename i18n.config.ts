import { getRequestConfig } from 'next-intl/server';
import en from './messages/en.json';
import uz from './messages/uz.json';
import ko from './messages/ko.json';

// Supported locales
export const locales = ['en', 'uz', 'ko'] as const;
export type Locale = (typeof locales)[number];

// Default locale
export const defaultLocale: Locale = 'en';

const messages = {
    en,
    uz,
    ko
};

export default getRequestConfig(async ({ requestLocale }) => {
    let locale = await requestLocale;

    if (!locale || !locales.includes(locale as Locale)) {
        locale = defaultLocale;
    }
    console.log('🌍 i18n.config.ts - Requested locale:', locale);

    // Validate that the incoming `locale` parameter is valid
    if (!locales.includes(locale as Locale)) {
        console.log('❌ Invalid locale, using default:', defaultLocale);
        return {
            locale: defaultLocale,
            messages: messages[defaultLocale],
        };
    }

    console.log('✅ Loading messages for locale:', locale);
    return {
        locale: locale as string,
        messages: messages[locale as Locale] || messages[defaultLocale],
    };
});
