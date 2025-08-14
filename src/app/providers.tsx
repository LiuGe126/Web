'use client';

import { I18nextProvider } from 'react-i18next';
import { createInstance } from 'i18next';
import resourcesToBackend from 'i18next-resources-to-backend';
import { initReactI18next } from 'react-i18next/initReactI18next';

const initI18next = async (lng: string, ns: string) => {
  const i18nInstance = createInstance();
  await i18nInstance
    .use(initReactI18next)
    .use(
      resourcesToBackend(
        (language: string, namespace: string) =>
          import(`../../public/locales/${language}/${namespace}.json`)
      )
    )
    .init({
      lng,
      ns,
      fallbackLng: 'zh',
    });
  return i18nInstance;
};

export async function I18nProvider({
  children,
  lng,
  ns = 'common',
}: {
  children: React.ReactNode;
  lng: string;
  ns?: string;
}) {
  const i18n = await initI18next(lng, ns);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}