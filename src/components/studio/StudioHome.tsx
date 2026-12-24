import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/seo';
import styles from './studio.module.css';

type Locale = 'zh' | 'en' | 'ja';

const copy = {
  zh: {
    title: 'AIRAI Studio｜一人 AI 產品工作室',
    description: 'AIRAI Studio 是 Lamont 的獨立 AI 產品工作室，探索 AI、日常生活與互動體驗。認識問問 Ask101、TaroTell 與開發中的實驗。',
    label: '獨立產品工作室 · 台灣',
    headline: '把 AI 做成\n生活裡的好工具。',
    intro: 'AIRAI 是一個獨立的一人產品工作室。從日常的提問、思考，到有趣的互動體驗，把想法做成可以真正使用的產品。',
    work: '探索產品', contact: '聯絡工作室', selected: '01 / 產品', section: '從想法到作品。',
    status: '可使用', soon: '開發中',
    askTitle: '問問 Ask101', askDescription: '以東方籤詩、易經等文化為起點，提供線上探索與 AI 解讀體驗。', askLabel: '東方文化 × AI',
    tarotTitle: 'TaroTell', tarotDescription: '透過塔羅牌與對話，把日常疑問慢慢整理成可以理解的方向。', tarotLabel: '塔羅 × 日常探索',
    linkLabel: '造訪網站',
    labLabel: '02 / 實驗室', labTitle: '下一個好玩的想法。', labDescription: '互動遊戲、AI 角色與介面體驗，仍在探索與開發中。',
    aboutLabel: '03 / 工作室', aboutTitle: '小而獨立，持續探索。',
    aboutDescription: '我相信 AI 最有意思的地方，不只是它能做什麼，而是它能陪我們完成什麼。我是 Lamont，一名獨立產品開發者，以 AIRAI 展示自己的作品、實驗與想法。',
    note: 'AIRAI 過往的企業顧問及客製開發服務已於 2026 年 5 月停止受理新案。本頁為獨立產品作品展示，不代表恢復原企業服務。',
    archive: '歷史營運公告', resources: '知識文章', privacy: '隱私權政策', terms: '歷史服務條款', footer: '獨立作品 · 不接受企業顧問或客製開發委託',
  },
  en: {
    title: 'AIRAI Studio | Independent AI product studio',
    description: 'AIRAI Studio is Lamont’s independent AI product studio, exploring everyday AI and interactive experiences through Ask101, TaroTell, and experiments.',
    label: 'Independent product studio · Taiwan',
    headline: 'AI that belongs\nin everyday life.',
    intro: 'AIRAI is an independent, one-person product studio. I turn curiosity into usable products for everyday questions, reflection, and playful interactive experiences.',
    work: 'Explore the products', contact: 'Contact the studio', selected: '01 / Products', section: 'Ideas made tangible.',
    status: 'Available', soon: 'In development',
    askTitle: 'Ask101', askDescription: 'Explore Eastern divination traditions, including fortune poems and the I Ching, through an online AI interpretation experience.', askLabel: 'Eastern culture × AI',
    tarotTitle: 'TaroTell', tarotDescription: 'A tarot and conversational experience for reflecting on everyday questions and finding clarity.', tarotLabel: 'Tarot × daily reflection',
    linkLabel: 'Visit website',
    labLabel: '02 / Lab', labTitle: 'The next playful idea.', labDescription: 'Interactive games, AI characters, and interface experiments are in exploration and development.',
    aboutLabel: '03 / Studio', aboutTitle: 'Small, independent, curious.',
    aboutDescription: 'What interests me about AI is not just what it can do, but what it helps us accomplish. I’m Lamont, an independent product developer. AIRAI is where I share my work, experiments, and ideas.',
    note: 'AIRAI stopped accepting new enterprise consulting and custom development projects in May 2026. This independent product portfolio does not reopen those services.',
    archive: 'Historical closure notice', resources: 'Knowledge archive', privacy: 'Privacy policy', terms: 'Historical terms', footer: 'Independent work · No enterprise consulting or custom development commissions',
  },
  ja: {
    title: 'AIRAI Studio｜独立系AIプロダクトスタジオ',
    description: 'AIRAI StudioはLamontによる独立系AIプロダクトスタジオ。Ask101、TaroTell、開発中の実験を紹介します。',
    label: '独立系プロダクトスタジオ · 台湾',
    headline: 'AIを、日常に\n役立つかたちへ。',
    intro: 'AIRAIは一人で運営する独立系プロダクトスタジオです。日常の問いや振り返り、遊び心のある体験を、実際に使えるプロダクトにします。',
    work: 'プロダクトを見る', contact: 'お問い合わせ', selected: '01 / プロダクト', section: 'アイデアを、かたちに。',
    status: '公開中', soon: '開発中',
    askTitle: 'Ask101', askDescription: 'おみくじや易経など東洋の文化を、オンラインのAI解釈体験から探求できます。', askLabel: '東洋文化 × AI',
    tarotTitle: 'TaroTell', tarotDescription: 'タロットと対話を通して、日常の問いを整理し、自分なりの方向を考える体験です。', tarotLabel: 'タロット × 日常の振り返り',
    linkLabel: 'サイトを見る',
    labLabel: '02 / ラボ', labTitle: '次の楽しいアイデア。', labDescription: 'インタラクティブゲーム、AIキャラクター、インターフェースの体験を研究・開発しています。',
    aboutLabel: '03 / スタジオ', aboutTitle: '小さく、独立して、探求を続ける。',
    aboutDescription: 'AIの面白さは、AIそのものの能力だけでなく、私たちが何を実現できるかにあると考えています。独立系開発者のLamontです。AIRAIは作品や実験、アイデアを紹介する場所です。',
    note: 'AIRAIは2026年5月に法人向けコンサルティング・受託開発の新規受付を終了しました。本ページは個人の作品紹介であり、従来のサービス再開を意味するものではありません。',
    archive: '過去の営業終了のお知らせ', resources: 'ナレッジ記事', privacy: 'プライバシーポリシー', terms: '過去の利用規約', footer: '独立した作品 · 法人向けコンサルティング・受託開発は受付していません',
  },
} as const;

export function studioMetadata(locale: Locale): Metadata {
  const c = copy[locale];
  const path = locale === 'zh' ? '' : '/' + locale;
  return {
    title: { absolute: c.title },
    description: c.description,
    keywords: ['AIRAI Studio', 'Ask101', 'TaroTell', 'AI', 'independent developer'],
    openGraph: {
      title: c.title, description: c.description, url: siteConfig.url + path,
      siteName: 'AIRAI Studio', type: 'website',
      locale: locale === 'zh' ? 'zh_TW' : locale === 'en' ? 'en_US' : 'ja_JP',
      images: [siteConfig.ogImage],
    },
    twitter: { card: 'summary_large_image', title: c.title, description: c.description, images: [siteConfig.ogImage] },
    alternates: { canonical: siteConfig.url + path, languages: {
      'zh-TW': siteConfig.url, 'en-US': siteConfig.url + '/en',
      'ja-JP': siteConfig.url + '/ja', 'x-default': siteConfig.url,
    } },
  };
}

function AskIllustration() {
  return (
    <svg viewBox="0 0 310 220" fill="none" aria-hidden="true" className={styles.art}>
      <circle cx="155" cy="108" r="88" stroke="#b67958" strokeWidth="1" opacity=".65" />
      <circle cx="155" cy="108" r="70" stroke="#b67958" strokeDasharray="2 6" opacity=".7" />
      <path d="M30 187H280M155 18V198" stroke="#a96d50" opacity=".2"/>
      <g transform="translate(155 104) rotate(-9)">
        <rect x="-37" y="-76" width="74" height="153" rx="6" fill="#f6d9a6"/>
        <rect x="-30" y="-69" width="60" height="139" rx="2" stroke="#b14632" strokeWidth="1"/>
        <circle cy="-43" r="12" stroke="#b14632" strokeWidth="1.4"/>
        <path d="M-15 -12H15M-15 2H15M-15 16H-4M4 16H15M-15 30H15M-15 44H15" stroke="#b14632" strokeWidth="4" strokeLinecap="round"/>
      </g>
      <g fill="#f6d9a6"><circle cx="58" cy="80" r="2"/><circle cx="247" cy="140" r="2"/><circle cx="223" cy="39" r="2"/></g>
    </svg>
  );
}
function TarotIllustration() {
  return (
    <svg viewBox="0 0 310 220" fill="none" aria-hidden="true" className={styles.art}>
      <circle cx="155" cy="110" r="90" stroke="#a192bc" opacity=".45" />
      <path d="M22 110H288M155 15V205" stroke="#a192bc" opacity=".18"/>
      <g transform="translate(122 107) rotate(-16)">
        <rect x="-40" y="-67" width="80" height="134" rx="8" fill="#373054" stroke="#a192bc"/>
        <rect x="-33" y="-60" width="66" height="120" rx="5" stroke="#a192bc" strokeDasharray="1 3"/>
      </g>
      <g transform="translate(177 109) rotate(11)">
        <rect x="-42" y="-70" width="84" height="140" rx="8" fill="#d1bddc" />
        <rect x="-35" y="-63" width="70" height="126" rx="4" stroke="#4f426e"/>
        <circle cy="-5" r="24" stroke="#4f426e" />
        <path d="M0 -37L6 -12L29 -5L6 1L0 28L-6 1L-29 -5L-6 -12Z" fill="#554470"/>
        <circle cy="45" r="3" fill="#554470"/>
      </g>
      <g fill="#d1bddc"><path d="M53 50v14m-7-7h14" stroke="#d1bddc"/><path d="M259 149v12m-6-6h12" stroke="#d1bddc"/><circle cx="243" cy="48" r="2"/><circle cx="67" cy="174" r="2"/></g>
    </svg>
  );
}

export default function StudioHome({ locale = 'zh' }: { locale?: Locale }) {
  const c = copy[locale];
  const prefix = locale === 'zh' ? '' : '/' + locale;
  return (
    <main className={styles.studio} lang={locale === 'zh' ? 'zh-Hant' : locale}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <Link href={prefix || '/'} className={styles.wordmark} aria-label="AIRAI Studio">air<span>ai</span><i>.</i><small>STUDIO</small></Link>
          <nav className={styles.nav} aria-label={locale === 'zh' ? '主選單' : locale === 'ja' ? 'メインメニュー' : 'Main navigation'}>
            <a href="#products">{c.work}</a>
            <a href="mailto:contact@airai.tw">{c.contact}</a>
            <div className={styles.languages} aria-label="Language">
              {([['zh', '/', '中'], ['en', '/en', 'EN'], ['ja', '/ja', '日']] as const).map(([lang, href, label]) => (
                <Link key={lang} href={href} hrefLang={lang === 'zh' ? 'zh-TW' : lang} aria-current={lang === locale ? 'page' : undefined}>{label}</Link>
              ))}
            </div>
          </nav>
        </header>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}><span className={styles.dot} />{c.label}</p>
            <h1>{c.headline.split('\n').map((line, i) => <span key={i}>{line}</span>)}</h1>
            <p className={styles.intro}>{c.intro}</p>
            <a className={styles.primary} href="#products">{c.work} <span aria-hidden="true">↓</span></a>
          </div>
          <div className={styles.heroArt} aria-hidden="true">
            <svg viewBox="0 0 400 320" fill="none">
              <defs><pattern id="studio-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" stroke="currentColor" strokeOpacity=".12" /></pattern></defs>
              <rect width="400" height="320" fill="url(#studio-grid)" />
              <g stroke="currentColor" strokeWidth="1.2">
                <circle cx="200" cy="160" r="117" opacity=".28"/>
                <ellipse cx="200" cy="160" rx="117" ry="44" transform="rotate(-35 200 160)" opacity=".5"/>
                <ellipse cx="200" cy="160" rx="117" ry="44" transform="rotate(35 200 160)" opacity=".5"/>
                <ellipse cx="200" cy="160" rx="44" ry="117" opacity=".5"/>
                <path d="M200 23v274M63 160h274" strokeDasharray="3 7" opacity=".5"/>
              </g>
              <g fill="currentColor"><circle cx="200" cy="160" r="7"/><circle cx="92" cy="114" r="4"/><circle cx="296" cy="228" r="4"/><circle cx="234" cy="52" r="3"/></g>
              <circle cx="200" cy="160" r="29" stroke="currentColor" strokeDasharray="2 4"/>
              <path d="M200 143V177M183 160H217" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <div className={styles.artCaption}><span>01 — LAB</span><span>AI / HUMAN / PLAY</span></div>
          </div>
        </section>

        <section id="products" className={styles.products}>
          <div className={styles.sectionHeading}><p className={styles.kicker}>{c.selected}</p><h2>{c.section}</h2></div>
          <div className={styles.productGrid}>
            <article className={styles.product}>
              <a className={styles.productVisual + ' ' + styles.ask} href="https://ask101.tw" aria-label={c.askTitle + ' — ' + c.linkLabel}>
                <span className={styles.visualIndex}>01 / ASK101</span><AskIllustration /><span className={styles.visualIndex}>{c.askLabel}</span>
              </a>
              <div className={styles.productInfo}>
                <div className={styles.productTitle}><h3>{c.askTitle}</h3><span className={styles.status}>{c.status}</span></div>
                <p>{c.askDescription}</p>
                <a className={styles.visit} href="https://ask101.tw">{c.linkLabel} <span aria-hidden="true">↗</span></a>
              </div>
            </article>
            <article className={styles.product}>
              <a className={styles.productVisual + ' ' + styles.tarot} href="https://tarotell.tw" aria-label={c.tarotTitle + ' — ' + c.linkLabel}>
                <span className={styles.visualIndex}>02 / TAROTELL</span><TarotIllustration /><span className={styles.visualIndex}>{c.tarotLabel}</span>
              </a>
              <div className={styles.productInfo}>
                <div className={styles.productTitle}><h3>{c.tarotTitle}</h3><span className={styles.status}>{c.status}</span></div>
                <p>{c.tarotDescription}</p>
                <a className={styles.visit} href="https://tarotell.tw">{c.linkLabel} <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          </div>
        </section>

        <section className={styles.lab}>
          <div><p className={styles.kicker}>{c.labLabel}</p><h2>{c.labTitle}</h2><p>{c.labDescription}</p></div>
          <div className={styles.labMarker} aria-hidden="true"><span>R&D</span><i>✳</i><span>{c.soon}</span></div>
        </section>

        <section id="studio" className={styles.about}>
          <div><p className={styles.kicker}>{c.aboutLabel}</p><h2>{c.aboutTitle}</h2></div>
          <div><p className={styles.aboutText}>{c.aboutDescription}</p><a className={styles.contact} href="mailto:contact@airai.tw">contact@airai.tw <span aria-hidden="true">↗</span></a><p className={styles.past}>{c.note} <Link href={prefix + '/announcement'}>{c.archive} ↗</Link></p></div>
        </section>
        <footer className={styles.footer}>
          <div><b>AIRAI Studio</b><p>{c.footer}</p></div>
          <nav aria-label="Archive">
            {locale === 'zh' && <Link href="/resources">{c.resources}</Link>}
            <Link href={prefix + '/announcement'}>{c.archive}</Link>
            <Link href={prefix + '/privacy'}>{c.privacy}</Link>
            <Link href={prefix + '/terms'}>{c.terms}</Link>
          </nav>
        </footer>
      </div>
    </main>
  );
}
