import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/seo';
import styles from './studio.module.css';
import ProductStage from './ProductStage';

type Locale = 'zh' | 'en' | 'ja';

const copy = {
  zh: {
    title: 'AIRAI｜AI 文化探索與互動產品',
    description: 'AIRAI 開發自有數位產品，結合 AI 解讀、命理知識與塔羅互動。探索 Ask101 問問的籤詩與易經，以及 TaroTell 每日抽牌與學習。',
    navProducts: '產品', navAbout: '關於 AIRAI', navContact: '聯絡',
    headline: '讓文化知識，走進日常探索。',
    intro: 'AIRAI 開發結合 AI 解讀、命理知識與塔羅互動的自有數位產品。',
    stageSwitch: '左右切換產品主視覺', stageScroll: '認識產品', stagePause: '暫停背景動態', stageResume: '恢復背景動態',
    productDetail: '從一個問題開始', live: '已上線產品', askModel: '免費探索；另提供付費 AI 解讀與報告。', tarotModel: '從免費每日抽牌開始，延伸至牌義百科與學習內容。', payment: '付費項目與價格', merchant: '問問商家資訊',
    approachLead: '我們把傳統的象徵與知識，轉化成可查詢、可互動、可理解的數位體驗。',
    filmLabel: '完整放映', filmClose: '關閉影片', filmFallback: '另開影片', filmPause: '暫停背景影片', filmPlay: '播放背景影片', filmSeconds: '60 秒', askFilmSeconds: '21 秒', askLine: '查籤詩・探索易經', tarotLine: '每日抽牌・查閱塔羅牌義', askFilm: '雲開殿', tarotFilm: '月亮、星星、太陽', chapter: '作品',
    explore: '探索產品', products: '產品', productsLabel: 'OUR PRODUCTS',
    askTitle: 'Ask101 問問', askCategory: '東方文化與 AI 解讀',
    askDesc: '觀音靈籤、月老靈籤、易經卜卦與籤詩百科，讓文化知識透過互動方式更容易探索。',
    askAlt: '問問首頁實際畫面：求籤、易經卜卦、八字和靈籤百科入口',
    askVisit: '前往問問', askTask: '查閱籤詩',
    tarotTitle: 'TaroTell', tarotCategory: '每日塔羅與牌義探索',
    tarotDesc: '從每日抽牌、牌義百科到塔羅學院，提供清楚的探索與學習路徑。',
    tarotAlt: 'TaroTell 實際每日抽牌結果畫面：牌面與閱讀完整指引入口',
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
    title: 'AIRAI | Interactive AI & Cultural Exploration Products',
    description: 'AIRAI develops its own digital products, combining AI-assisted interpretation, divination and tarot. Explore Ask101 fortune poems and I Ching, and the TaroTell daily tarot experience.',
    navProducts: 'Products', navAbout: 'About AIRAI', navContact: 'Contact',
    headline: 'Cultural knowledge. New ways to explore.',
    intro: 'AIRAI builds interactive digital products for AI-assisted divination and everyday tarot exploration.',
    stageSwitch: 'Switch product scenes', stageScroll: 'Explore our products', stagePause: 'Pause background motion', stageResume: 'Resume background motion',
    productDetail: 'It starts with a question', live: 'Live product', askModel: 'Free exploration, with paid AI-assisted readings and reports.', tarotModel: 'Start with a free daily card, then explore card meanings and learning resources.', payment: 'Services and pricing', merchant: 'Ask101 merchant information',
    approachLead: 'We turn cultural symbols and knowledge into digital experiences people can explore, interact with and understand.',
    filmLabel: 'Watch the film', filmClose: 'Close film', filmFallback: 'Open video separately', filmPause: 'Pause background video', filmPlay: 'Play background video', filmSeconds: '60 sec', askFilmSeconds: '21 sec', askLine: 'Fortune poems & the I Ching', tarotLine: 'Daily tarot & card meanings', askFilm: 'Temple of Clearing Clouds', tarotFilm: 'Moon, Stars, Sun', chapter: 'PRODUCT',
    explore: 'Explore products', products: 'Products', productsLabel: 'OUR PRODUCTS',
    askTitle: 'Ask101', askCategory: 'Eastern culture & AI-assisted interpretation',
    askDesc: 'Explore traditional fortune poems, the I Ching, and a searchable cultural knowledge library.',
    askAlt: 'Actual Ask101 homepage with fortune poems, I Ching, and knowledge library options',
    askVisit: 'Visit Ask101', askTask: 'Explore fortune poems',
    tarotTitle: 'TaroTell', tarotCategory: 'Daily tarot & card meanings',
    tarotDesc: 'A daily card experience, tarot reference library, and learning resources for self-reflection.',
    tarotAlt: 'Actual TaroTell daily card result with card and link to read the guidance',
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
    title: 'AIRAI｜AIと文化を探索するデジタルプロダクト',
    description: 'AIRAIはAIによる解釈と文化の知識を組み合わせたデジタルプロダクトを開発しています。Ask101の籤詩や易経、TaroTellの毎日のタロットを体験できます。',
    navProducts: 'プロダクト', navAbout: 'AIRAIについて', navContact: 'お問い合わせ',
    headline: '文化の知恵を、日々の探索へ。',
    intro: 'AIRAIはAIによる解釈、東洋の占い、タロットを組み合わせた独自のデジタルプロダクトを開発しています。',
    stageSwitch: 'プロダクトの映像を切り替える', stageScroll: 'プロダクトを知る', stagePause: '背景の動きを停止', stageResume: '背景の動きを再開',
    productDetail: 'ひとつの問いから始まる', live: '公開中のプロダクト', askModel: '無料で探索でき、有料のAI解釈とレポートも提供しています。', tarotModel: '無料のデイリーカードから、カードの意味や学習コンテンツへ。', payment: 'サービスと料金', merchant: 'Ask101の事業者情報',
    approachLead: '文化の象徴や知識を、調べて、体験して、理解できるデジタルプロダクトにします。',
    filmLabel: 'ブランド映像を見る', filmClose: '映像を閉じる', filmFallback: '別画面で再生', filmPause: '背景映像を停止', filmPlay: '背景映像を再生', filmSeconds: '60秒', askFilmSeconds: '21秒', askLine: '籤詩を調べる・易経を探る', tarotLine: '毎日のタロット・カードの意味', askFilm: '雲開殿', tarotFilm: '月・星・太陽', chapter: '作品',
    explore: 'プロダクトを見る', products: 'プロダクト', productsLabel: 'OUR PRODUCTS',
    askTitle: 'Ask101', askCategory: '東洋文化とAIによる解釈',
    askDesc: 'おみくじ、易経、籤詩の知識ライブラリを通して東洋文化を探求できます。',
    askAlt: 'Ask101の実際のホーム画面。おみくじ、易経、文化知識の入口',
    askVisit: 'Ask101へ', askTask: '籤詩を調べる',
    tarotTitle: 'TaroTell', tarotCategory: '毎日のタロットとカードの意味',
    tarotDesc: '毎日のカード、タロットの知識ライブラリ、学習コンテンツで自己理解を深めます。',
    tarotAlt: 'TaroTellの実際のデイリーカード結果画面と解説へのリンク',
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
      visit: c.askVisit, url: 'https://ask101.tw/', task: c.askTask, taskUrl: 'https://ask101.tw/divination', model: c.askModel, alt: c.askAlt, screenshot: '/images/products/ask101-home.jpg', width: 1348, height: 926,
    },
    {
      id: 'tarotell', index: '02', brand: 'TaroTell', title: c.tarotTitle, line: c.tarotLine, description: c.tarotDesc,
      poster: '/images/films/tarotell-v5-mobile-web.webp', posterAvifLarge: '/images/films/tarotell-v5-mobile-1080-web.avif', widePoster: '/images/films/tarotell-v5-wide-web.webp', posterAvif: '/images/films/tarotell-v5-mobile-720-web.avif', widePosterAvif: '/images/films/tarotell-v5-wide-1920-web.avif', widePosterAvifSmall: '/images/films/tarotell-v5-wide-1440-web.avif', widePosterAvifWidth: 1920,
      ambient: '/videos/tarotell-garden-v5-mobile.mp4', wideAmbient: '/videos/tarotell-garden-v5-wide.mp4',
      film: '/videos/tarotell-moon-star-sun-web.mp4', filmTitle: c.tarotFilm,
      visit: c.tarotVisit, url: 'https://tarotell.tw/', task: c.tarotTask, taskUrl: 'https://tarotell.tw/daily', model: c.tarotModel, alt: c.tarotAlt, screenshot: '/images/products/tarotell-daily-actual.jpg', width: 960, height: 720,
    },
  ];
  return (
    <main className={styles.studio} lang={locale === 'zh' ? 'zh-Hant' : locale}>
      <header className={styles.header}>
        <Link href={prefix || '/'} className={styles.wordmark} aria-label="AIRAI">AIRAI</Link>
        <span className={styles.identity}>AI · PRODUCTS</span>
        <nav className={styles.nav} aria-label={locale === 'zh' ? '主選單' : locale === 'ja' ? 'メインメニュー' : 'Main navigation'}>
          <a href="#product-details">{c.navProducts}</a>
          <a className={styles.navAbout} href="#about">{c.navAbout}</a>
          <a className={styles.navAbout} href="#contact">{c.navContact}</a>
        </nav>
        <div className={styles.languages} aria-label="Language">
          {([['zh', '/', '中'], ['en', '/en', 'EN'], ['ja', '/ja', '日']] as const).map(([lang, href, label]) => (
            <a key={lang} href={href + '?lang=' + lang} hrefLang={lang === 'zh' ? 'zh-TW' : lang} aria-current={lang === locale ? 'page' : undefined}>{label}</a>
          ))}
        </div>
      </header>
      <ProductStage products={products} headline={c.headline} intro={c.intro} label={c.products} switchLabel={c.stageSwitch}
        pauseLabel={c.stagePause} resumeLabel={c.stageResume} scrollLabel={c.stageScroll} locale={locale}/>
      <div className={styles.shell}>
        <section id="product-details" className={styles.detailSection}>
          <div className={styles.sectionHeading}><h2>{c.productDetail}</h2><span>PRODUCTS</span></div>
          <div className={styles.detailProducts}>{products.map(p=>
            <article className={styles.detailProduct} key={p.id}>
              <div className={styles.detailText}><p className={styles.detailLive}><i/>{c.live}</p>
              <h3>{p.title}</h3><p className={styles.detailCategory}>{p.line}</p><p>{p.description}</p>
              <p className={styles.detailModel}>{p.model}</p>
              <div className={styles.detailLinks}><a href={p.taskUrl}>{p.task} <Arrow/></a>
              {p.id==='ask101'&&<a href="https://ask101.tw/legal/payment">{c.payment} <Arrow/></a>}</div></div>
              <div className={styles.detailPicture}>{/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.screenshot} alt={p.alt} loading="lazy" width={p.width} height={p.height}/></div>
            </article>)}</div>
        </section>
        <section id="about" className={styles.about}>
          <div className={styles.sectionHeading}><h2><i aria-hidden="true" />{c.about}</h2><span>ABOUT</span></div>
          <p className={styles.aboutText}>{c.approachLead}</p>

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
            <a href="https://ask101.tw/legal/business">{c.merchant}<Arrow /></a>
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
