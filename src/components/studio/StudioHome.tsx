import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/seo';
import styles from './studio.module.css';
import { CinemaChapter } from './ProductFilm';

type Locale = 'zh' | 'en' | 'ja';

const copy = {
  zh: {
    title: 'AIRAI｜AI 產品與數位體驗',
    description: 'AIRAI 將 AI 技術、內容與互動設計結合，開發可直接體驗的數位產品。探索問問 Ask101 與 TaroTell。',
    navProducts: '產品', navAbout: '關於 AIRAI', navContact: '聯絡',
    headline: 'AI 產品與數位體驗',
    intro: '讓 AI 技術、內容與互動設計，成為可直接體驗的產品。',
    filmLabel: '完整放映', filmClose: '關閉影片', filmFallback: '另開影片', filmPause: '暫停背景影片', filmPlay: '播放背景影片', filmSeconds: '60 秒', askFilmSeconds: '21 秒', askLine: '查籤詩・探索易經', tarotLine: '每日抽牌・查閱塔羅牌義', askFilm: '雲開殿', tarotFilm: '月亮、星星、太陽', chapter: '作品',
    explore: '探索產品', products: '產品', productsLabel: 'OUR PRODUCTS',
    askTitle: 'Ask101 問問', askCategory: '東方文化與 AI 解讀',
    askDesc: '觀音靈籤、月老靈籤、易經卜卦與籤詩百科，讓文化知識透過互動方式更容易探索。',
    askAlt: '問問首頁實際畫面：求籤、易經卜卦、八字和靈籤百科入口',
    askVisit: '前往問問', askTask: '查閱籤詩',
    tarotTitle: 'TaroTell', tarotCategory: '每日塔羅與牌義探索',
    tarotDesc: '從每日抽牌、牌義百科到塔羅學院，提供清楚的探索與學習路徑。',
    tarotAlt: 'TaroTell 首頁實際畫面：每日占卜、塔羅學院與尚未開放的獨立對話預告',
    tarotVisit: '前往 TaroTell', tarotTask: '抽今日牌',
    about: '關於 AIRAI', aboutText: 'AIRAI 專注 AI 產品與數位體驗的設計與開發，將內容、技術與互動流程整合為可使用的線上服務。',
    approach: '產品設計的著眼點',
    principleOne: '內容與知識', detailOne: '讓籤詩、牌義與文化內容易於閱讀和探索。',
    principleTwo: '清楚的互動', detailTwo: '以可直接操作的產品流程呈現功能。',
    principleThree: 'AI 使用邊界', detailThree: '各產品提供使用說明及內容限制，供使用者判斷與參考。',
    contact: '聯絡與支援', contactLead: '如需問問產品支援或 TaroTell 隱私相關資訊，請參考下列官方連結。',
    askSupport: '問問產品支援', tarotSupport: 'TaroTell 隱私相關聯絡資訊',
    legacyContact: '既有合作與公告聯繫', archive: '歷史營運公告', archiveResources: '歷史知識資源',
    privacy: '網站隱私權政策', terms: '歷史服務條款', footer: 'AI Products & Digital Experiences',
  },
  en: {
    title: 'AIRAI | AI Products & Digital Experiences',
    description: 'AIRAI brings AI, content, and interaction design together in usable digital products. Explore Ask101 and TaroTell.',
    navProducts: 'Products', navAbout: 'About AIRAI', navContact: 'Contact',
    headline: 'AI products & digital experiences.',
    intro: 'Bringing AI, content, and interaction design together in products you can experience.',
    filmLabel: 'Watch the film', filmClose: 'Close film', filmFallback: 'Open video separately', filmPause: 'Pause background video', filmPlay: 'Play background video', filmSeconds: '60 sec', askFilmSeconds: '21 sec', askLine: 'Fortune poems & the I Ching', tarotLine: 'Daily tarot & card meanings', askFilm: 'Temple of Clearing Clouds', tarotFilm: 'Moon, Stars, Sun', chapter: 'PRODUCT',
    explore: 'Explore products', products: 'Products', productsLabel: 'OUR PRODUCTS',
    askTitle: 'Ask101', askCategory: 'Eastern culture & AI-assisted interpretation',
    askDesc: 'Explore traditional fortune poems, the I Ching, and a searchable cultural knowledge library.',
    askAlt: 'Actual Ask101 homepage with fortune poems, I Ching, and knowledge library options',
    askVisit: 'Visit Ask101', askTask: 'Explore fortune poems',
    tarotTitle: 'TaroTell', tarotCategory: 'Daily tarot & card meanings',
    tarotDesc: 'A daily card experience, tarot reference library, and learning resources for self-reflection.',
    tarotAlt: 'Actual TaroTell homepage with daily tarot, learning, and standalone dialogue preview',
    tarotVisit: 'Visit TaroTell', tarotTask: 'Draw a daily card',
    about: 'About AIRAI', aboutText: 'AIRAI focuses on the design and development of AI products and digital experiences, bringing content, technology, and interaction into usable online services.',
    approach: 'Our product approach',
    principleOne: 'Content & knowledge', detailOne: 'Make fortune poems, tarot meanings, and cultural content easy to explore.',
    principleTwo: 'Clear interaction', detailTwo: 'Present features through product experiences that can be used directly.',
    principleThree: 'AI boundaries', detailThree: 'Each product explains its use and content limitations so users can make their own judgments.',
    contact: 'Contact & support', contactLead: 'For Ask101 product support or TaroTell privacy information, use the official links below.',
    askSupport: 'Ask101 support', tarotSupport: 'TaroTell privacy information & contact',
    legacyContact: 'Existing engagements & notices', archive: 'Historical service notice', archiveResources: 'Knowledge archive',
    privacy: 'Website privacy policy', terms: 'Historical service terms', footer: 'AI Products & Digital Experiences',
  },
  ja: {
    title: 'AIRAI｜AIプロダクトとデジタル体験',
    description: 'AIRAIはAI技術、コンテンツ、インタラクションデザインを組み合わせたデジタルプロダクトを開発しています。Ask101とTaroTellをご覧ください。',
    navProducts: 'プロダクト', navAbout: 'AIRAIについて', navContact: 'お問い合わせ',
    headline: 'AIプロダクトとデジタル体験',
    intro: 'AI技術、コンテンツ、インタラクションデザインを、実際に体験できるプロダクトへ。',
    filmLabel: 'ブランド映像を見る', filmClose: '映像を閉じる', filmFallback: '別画面で再生', filmPause: '背景映像を停止', filmPlay: '背景映像を再生', filmSeconds: '60秒', askFilmSeconds: '21秒', askLine: '籤詩を調べる・易経を探る', tarotLine: '毎日のタロット・カードの意味', askFilm: '雲開殿', tarotFilm: '月・星・太陽', chapter: '作品',
    explore: 'プロダクトを見る', products: 'プロダクト', productsLabel: 'OUR PRODUCTS',
    askTitle: 'Ask101', askCategory: '東洋文化とAIによる解釈',
    askDesc: 'おみくじ、易経、籤詩の知識ライブラリを通して東洋文化を探求できます。',
    askAlt: 'Ask101の実際のホーム画面。おみくじ、易経、文化知識の入口',
    askVisit: 'Ask101へ', askTask: '籤詩を調べる',
    tarotTitle: 'TaroTell', tarotCategory: '毎日のタロットとカードの意味',
    tarotDesc: '毎日のカード、タロットの知識ライブラリ、学習コンテンツで自己理解を深めます。',
    tarotAlt: 'TaroTellの実際のホーム画面。毎日のタロット、学習、未公開の対話機能の予告',
    tarotVisit: 'TaroTellへ', tarotTask: '今日のカードを引く',
    about: 'AIRAIについて', aboutText: 'AIRAIはAIプロダクトとデジタル体験の設計・開発に注力し、コンテンツ、技術、インタラクションを実際に利用できるオンラインサービスへと組み合わせています。',
    approach: 'プロダクト設計の視点',
    principleOne: 'コンテンツと知識', detailOne: '籤詩やカードの意味、文化コンテンツを探求しやすくします。',
    principleTwo: 'わかりやすい操作', detailTwo: '実際に操作できる体験を通じて機能を提示します。',
    principleThree: 'AI利用の範囲', detailThree: '各プロダクトで利用方法やコンテンツの制限を案内します。',
    contact: 'お問い合わせとサポート', contactLead: 'Ask101の製品サポート、TaroTellのプライバシー情報は、以下の公式リンクをご確認ください。',
    askSupport: 'Ask101 サポート', tarotSupport: 'TaroTell プライバシー情報と連絡先',
    legacyContact: '既存のお取引・お知らせ', archive: '過去のサービスに関するお知らせ', archiveResources: 'ナレッジアーカイブ',
    privacy: 'サイトのプライバシーポリシー', terms: '過去のサービス規約', footer: 'AI Products & Digital Experiences',
  },
} as const;

export function studioMetadata(locale: Locale): Metadata {
  const c = copy[locale];
  const path = locale === 'zh' ? '' : '/' + locale;
  return {
    title: { absolute: c.title },
    description: c.description,
    keywords: ['AIRAI', 'Ask101', 'TaroTell', 'AI products', 'digital experiences'],
    openGraph: {
      title: c.title, description: c.description, url: siteConfig.url + path,
      siteName: 'AIRAI', type: 'website',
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

const Arrow = () => <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>;

export default function StudioHome({ locale = 'zh' }: { locale?: Locale }) {
  const c = copy[locale];
  const prefix = locale === 'zh' ? '' : '/' + locale;
  const products = [
    {
      id: 'ask101', index: '01', brand: 'Ask101', title: c.askTitle, line: c.askLine, description: c.askDesc,
      poster: '/images/films/ask101-poster-v42-mobile.webp', posterLarge: '/images/films/ask101-poster-v42-mobile-1080.webp', posterAvifLarge: '/images/films/ask101-poster-v42-mobile-1080.avif', widePoster: '/images/films/ask101-poster-v42-wide.webp', posterAvif: '/images/films/ask101-poster-v42-mobile.avif', widePosterAvif: '/images/films/ask101-poster-v42-wide-2560.avif', widePosterAvifSmall: '/images/films/ask101-poster-v42-wide-1440.avif', widePosterAvifWidth: 2560, matchedPoster: true, screeningAspect: 'wide' as const,
      ambient: '/videos/ask101-yunkai-v42-hero-mobile.mp4', wideAmbient: '/videos/ask101-yunkai-v42-hero-wide.mp4',
      film: '/videos/ask101-yunkai-v42-showcase-21s.mp4', filmTitle: c.askFilm,
      visit: c.askVisit, url: 'https://ask101.tw/', task: c.askTask, taskUrl: 'https://ask101.tw/divination',
    },
    {
      id: 'tarotell', index: '02', brand: 'TaroTell', title: c.tarotTitle, line: c.tarotLine, description: c.tarotDesc,
      poster: '/images/films/tarotell-poster-mobile.webp', widePoster: '/images/films/tarotell-poster-wide.webp', posterAvif: '/images/films/tarotell-poster-mobile.avif', widePosterAvif: '/images/films/tarotell-poster-wide.avif', widePosterAvifSmall: '/images/films/tarotell-poster-wide-1440.avif',
      ambient: '/videos/tarotell-ambient-hd-mobile.mp4', wideAmbient: '/videos/tarotell-ambient-hd-wide.mp4',
      film: '/videos/tarotell-moon-star-sun-web.mp4', filmTitle: c.tarotFilm,
      visit: c.tarotVisit, url: 'https://tarotell.tw/', task: c.tarotTask, taskUrl: 'https://tarotell.tw/daily',
    },
  ];
  return (
    <main className={styles.studio} lang={locale === 'zh' ? 'zh-Hant' : locale}>
      <header className={styles.header}>
        <Link href={prefix || '/'} className={styles.wordmark} aria-label="AIRAI">AIRAI</Link>
        <h1 className={styles.identity}>{c.headline}</h1>
        <nav className={styles.nav} aria-label={locale === 'zh' ? '主選單' : locale === 'ja' ? 'メインメニュー' : 'Main navigation'}>
          <a href="#ask101">Ask101</a>
          <a href="#tarotell">TaroTell</a>
          <a className={styles.navAbout} href="#about">{c.navAbout}</a>
          <a className={styles.navAbout} href="#contact">{c.navContact}</a>
        </nav>
        <div className={styles.languages} aria-label="Language">
          {([['zh', '/', '中'], ['en', '/en', 'EN'], ['ja', '/ja', '日']] as const).map(([lang, href, label]) => (
            <a key={lang} href={href + '?lang=' + lang} hrefLang={lang === 'zh' ? 'zh-TW' : lang} aria-current={lang === locale ? 'page' : undefined}>{label}</a>
          ))}
        </div>
      </header>
      <section id="products" className={styles.chapters} aria-label={c.products}>
        {products.map((product) => (
          <CinemaChapter key={product.id} product={product} chapterLabel={c.chapter}
            filmLabel={c.filmLabel} closeLabel={c.filmClose} fallbackLabel={c.filmFallback}
            pauseLabel={c.filmPause} playLabel={c.filmPlay} secondsLabel={product.id === 'ask101' ? c.askFilmSeconds : c.filmSeconds} />
        ))}
      </section>
      <div className={styles.shell}>
        <section id="about" className={styles.about}>
          <div className={styles.sectionHeading}><h2><i aria-hidden="true" />{c.about}</h2><span>ABOUT</span></div>
          <p className={styles.aboutText}>{c.aboutText}</p>
          <div className={styles.productProof}>{products.map(product => <a key={product.id} href={product.taskUrl}>{product.brand} · {product.task} <Arrow /></a>)}</div>
          <p className={styles.approachLabel}>{c.approach}</p>
          <div className={styles.approach}>
            {[[c.principleOne,c.detailOne],[c.principleTwo,c.detailTwo],[c.principleThree,c.detailThree]].map(([title,detail],i)=>
              <div className={styles.principle} key={title}><span>0{i+1}</span><h3>{title}</h3><p>{detail}</p></div>
            )}
          </div>
        </section>

        <section id="contact" className={styles.contact}>
          <div><div className={styles.sectionHeading}><h2><i aria-hidden="true" />{c.contact}</h2><span>CONTACT</span></div><p className={styles.contactLead}>{c.contactLead}</p></div>
          <div className={styles.contactLinks}>
            <a href="https://ask101.tw/legal/contact">{c.askSupport}<Arrow /></a>
            <a href="https://tarotell.tw/privacy">{c.tarotSupport}<Arrow /></a>
            <div className={styles.legacy}><span>{c.legacyContact}</span><a href="mailto:contact@airai.tw">contact@airai.tw <Arrow /></a></div>
          </div>
        </section>
        <footer className={styles.footer}>
          <div><b>AIRAI</b><p>{c.footer}</p></div>
          <nav aria-label="Policies and archive">
            <Link href={prefix + '/privacy'}>{c.privacy}</Link>
            <Link href={prefix + '/terms'}>{c.terms}</Link>
            <Link href={prefix + '/announcement'}>{c.archive}</Link>
            {locale === 'zh' && <Link href="/resources">{c.archiveResources}</Link>}
          </nav>
        </footer>
      </div>
    </main>
  );
}
