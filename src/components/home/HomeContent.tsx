'use client';

import Image from 'next/image';
import Link from 'next/link';
import {useLocale} from '@/components/layout/LocaleProvider';
import {getProjectById} from '@/lib/projects';

const featured = ['a9n-microkernel', 'nanami', 'spencer'].map(id => getProjectById(id)!);

export function HomeContent() {
    const {locale} = useLocale();
    return <div className="page-shell home-page">
        <section className="home-intro">
            <div>
                <h1>Rekka <span className="text-secondary">“horizon”</span> IGUMI</h1>
                <p className="home-name">伊組 烈火 · horizon2k38</p>
                <p className="home-description">{locale === 'ja' ? 'マイクロカーネルやハイパーバイザに関心があり，低レイヤのソフトウェアを開発しています．A9Nマイクロカーネルと，その上で動作するOSを作っています．' : 'I develop low-level software, with a focus on microkernels and hypervisors. I build the A9N microkernel and operating systems that run on it.'}</p>
                <div className="intro-links">
                    <Link href="/about">{locale === 'ja' ? 'プロフィール' : 'About me'}</Link>
                    <a href="https://github.com/horizon2038">GitHub <span aria-hidden="true">↗</span></a>
                    <a href="mailto:me@horizon2k38.com">{locale === 'ja' ? 'メール' : 'Email'}</a>
                </div>
            </div>
            <Image src="/images/horizon-real.jpeg" alt={locale === 'ja' ? '伊組烈火の写真' : 'Rekka IGUMI'} width={200} height={200} className="home-portrait" priority />
        </section>
        <section aria-labelledby="featured-heading">
            <div className="section-heading"><h2 id="featured-heading">{locale === 'ja' ? '主なプロジェクト' : 'Selected projects'}</h2><Link href="/projects">{locale === 'ja' ? 'すべて見る' : 'All projects'} <span aria-hidden="true">→</span></Link></div>
            <div className="featured-projects">{featured.map(project => <article key={project.id}>
                <Link href={`/projects#${project.id}`} className="featured-image" aria-label={`${project.title} ${locale === 'ja' ? 'の紹介' : 'overview'}`}><Image src={project.image!} alt={project.title} width={640} height={360} sizes="(max-width: 640px) 100vw, 33vw" /></Link>
                <h3><Link href={`/projects#${project.id}`}>{project.title}</Link></h3>
                <p>{project[locale].shortDescription}</p>
            </article>)}</div>
        </section>
        <section className="home-blog" aria-labelledby="home-blog-heading">
            <h2 id="home-blog-heading">{locale === 'ja' ? 'ブログ' : 'Blog'}</h2>
            <p>{locale === 'ja' ? 'OS開発やプログラミングについて書いています．' : 'Notes on OS development and programming, written in Japanese.'}</p>
            <Link href="/blog">{locale === 'ja' ? '記事一覧' : 'Read the blog'} <span aria-hidden="true">→</span></Link>
        </section>
    </div>;
}
