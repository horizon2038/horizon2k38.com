'use client';

import {createContext, useContext, useEffect, useState} from 'react';
import {usePathname} from 'next/navigation';
import type {Locale} from '@/lib/projects';

const LocaleContext = createContext<{
    locale: Locale;
    setLocale: (locale: Locale) => void;
}>({locale: 'ja', setLocale: () => {}});

export function LocaleProvider({children}: {children: React.ReactNode}) {
    const [locale, setLocaleState] = useState<Locale>('ja');
    const pathname = usePathname();

    useEffect(() => {
        try {
            const saved = localStorage.getItem('horizon-locale');
            if (saved === 'ja' || saved === 'en') setLocaleState(saved);
        } catch { /* Browser storage is optional. */ }
    }, []);

    useEffect(() => {
        const translated = ['/', '/about', '/projects'].includes(pathname);
        document.documentElement.lang = translated ? locale : pathname.startsWith('/tools') ? 'en' : 'ja';
    }, [locale, pathname]);

    function setLocale(value: Locale) {
        setLocaleState(value);
        try { localStorage.setItem('horizon-locale', value); } catch { /* Optional preference. */ }
    }

    return <LocaleContext.Provider value={{locale, setLocale}}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
    return useContext(LocaleContext);
}
