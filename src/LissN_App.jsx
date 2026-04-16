import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, RotateCw, Bookmark, BookmarkCheck, Search, Menu, X, ChevronRight, Volume2, FileText, Globe, Languages, StickyNote, CheckCircle2, XCircle, Clock, TrendingUp, Cpu, Building2, Users, DollarSign } from 'lucide-react';

const LissNApp = () => {
  const [currentView, setCurrentView] = useState('home'); // home, article, bookmarks, memos
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [displayMode, setDisplayMode] = useState('both'); // english, japanese, both
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [bookmarks, setBookmarks] = useState([1, 3]);
  const [memos, setMemos] = useState([
    { id: 1, word: 'supply chain', meaning: 'サプライチェーン、供給網', articleTitle: 'Toyota Restructures Global Supply Chain' },
    { id: 2, word: 'monetary policy', meaning: '金融政策', articleTitle: 'BOJ Signals Gradual Rate Normalization' },
  ]);
  const [selectedKeyword, setSelectedKeyword] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const intervalRef = useRef(null);

  const categories = [
    { id: 'all', name: 'All', jp: '全て', icon: Globe },
    { id: 'world', name: 'World', jp: '世界情勢', icon: Globe },
    { id: 'economy', name: 'Economy', jp: 'グローバル経済', icon: DollarSign },
    { id: 'politics', name: 'Politics', jp: '国内政治・景気', icon: TrendingUp },
    { id: 'business', name: 'Business', jp: '企業戦略', icon: Building2 },
    { id: 'tech', name: 'Technology', jp: 'テクノロジー', icon: Cpu },
    { id: 'society', name: 'Society', jp: '社会・トレンド', icon: Users },
  ];

  const articles = [
    {
      id: 1,
      category: 'tech',
      categoryLabel: 'Technology',
      title: 'Japan Pledges $65 Billion to Boost Chip and AI Industries',
      titleJp: '日本、半導体・AI産業に10兆円支援へ',
      date: 'Apr 15, 2026',
      duration: 142,
      level: 'Standard',
      easy: false,
      thumbnail: 'circuit',
      narrator: 'American English',
      paragraphs: [
        {
          en: 'Japan announced a sweeping <kw data-meaning="産業政策">industrial policy</kw> package worth approximately 10 trillion yen to accelerate domestic production of advanced semiconductors and strengthen artificial intelligence capabilities over the next decade.',
          jp: '日本は、先端半導体の国内生産を加速し、今後10年間で人工知能（AI）能力を強化するため、約10兆円規模の包括的な産業政策パッケージを発表した。',
        },
        {
          en: 'The initiative aims to reduce dependence on foreign chip suppliers and position Japan as a <kw data-meaning="戦略的拠点">strategic hub</kw> in the global technology <kw data-meaning="サプライチェーン">supply chain</kw>. Officials emphasized that economic security has become inseparable from national security.',
          jp: 'この取り組みは、海外のチップサプライヤーへの依存を減らし、日本をグローバル技術サプライチェーンにおける戦略的拠点として位置付けることを目的としている。当局者は、経済安全保障が国家安全保障と不可分になっていると強調した。',
        },
        {
          en: 'Prime Minister said the funding would be distributed through <kw data-meaning="補助金">subsidies</kw>, tax incentives, and low-interest loans to both domestic manufacturers and foreign firms willing to build facilities in Japan. Rapidus, the Japanese chipmaker backed by major corporations, is expected to be a primary beneficiary.',
          jp: '首相は、この資金は補助金、税制優遇、低利融資を通じて、国内メーカーおよび日本に施設を建設する意欲のある外国企業の双方に分配されると述べた。主要企業が支援する日本の半導体メーカーのRapidusが、主要な受益者になると見込まれている。',
        },
        {
          en: 'Analysts welcomed the move but warned that execution remains the critical challenge. "Funding alone cannot solve the talent <kw data-meaning="不足">shortage</kw> or the decades of underinvestment in this sector," said one Tokyo-based industry expert.',
          jp: 'アナリストはこの動きを歓迎したものの、実行が依然として重要な課題であると警告した。東京のある業界専門家は「資金だけでは、人材不足やこの分野における数十年にわたる投資不足を解決することはできない」と述べた。',
        },
      ],
      keywords: [
        { word: 'industrial policy', meaning: '産業政策' },
        { word: 'strategic hub', meaning: '戦略的拠点' },
        { word: 'supply chain', meaning: 'サプライチェーン' },
        { word: 'subsidies', meaning: '補助金' },
        { word: 'shortage', meaning: '不足' },
      ],
      quiz: [
        {
          q: 'What is the approximate size of the announced funding package?',
          options: ['1 trillion yen', '10 trillion yen', '65 trillion yen', '100 trillion yen'],
          correct: 1,
        },
        {
          q: 'Which of the following is a stated goal of the initiative?',
          options: [
            'Increase exports to China',
            'Reduce dependence on foreign chip suppliers',
            'Lower domestic electricity prices',
            'Expand agricultural production',
          ],
          correct: 1,
        },
        {
          q: 'What did analysts identify as the critical challenge?',
          options: ['Currency volatility', 'Political opposition', 'Execution and talent shortage', 'Foreign competition'],
          correct: 2,
        },
      ],
    },
    {
      id: 2,
      category: 'economy',
      categoryLabel: 'Economy',
      title: 'BOJ Signals Gradual Rate Normalization Amid Stable Inflation',
      titleJp: '日銀、安定したインフレ下で段階的な金利正常化を示唆',
      date: 'Apr 15, 2026',
      duration: 118,
      level: 'Easy',
      easy: true,
      thumbnail: 'graph',
      narrator: 'British English',
      paragraphs: [
        {
          en: 'The Bank of Japan hinted at further interest rate hikes this year. The central bank said <kw data-meaning="金融政策">monetary policy</kw> needs to normalize slowly.',
          jp: '日本銀行は、今年さらなる利上げを示唆した。中央銀行は、金融政策を緩やかに正常化する必要があると述べた。',
        },
        {
          en: 'Inflation has stayed near the 2% target for over a year. Wages are also rising. These signs suggest the economy is recovering.',
          jp: 'インフレは1年以上にわたり2%の目標近辺で推移している。賃金も上昇している。これらの兆候は、経済が回復していることを示唆している。',
        },
        {
          en: 'However, the BOJ governor warned that moving too fast could hurt growth. He promised to watch the data carefully before making decisions.',
          jp: 'ただし、日銀総裁は、動きが速すぎると成長を損なう可能性があると警告した。彼は、決定を下す前にデータを注意深く監視すると約束した。',
        },
      ],
      keywords: [
        { word: 'monetary policy', meaning: '金融政策' },
        { word: 'interest rate', meaning: '金利' },
        { word: 'inflation', meaning: 'インフレ' },
      ],
      quiz: [
        {
          q: 'What does the BOJ plan to do this year?',
          options: ['Cut rates', 'Raise rates gradually', 'Keep rates unchanged', 'Announce new QE'],
          correct: 1,
        },
        {
          q: 'How long has inflation been near the 2% target?',
          options: ['Three months', 'Six months', 'Over a year', 'Five years'],
          correct: 2,
        },
        {
          q: 'What did the governor warn about?',
          options: [
            'Moving too slowly',
            'Moving too fast could hurt growth',
            'Foreign exchange risks',
            'Stock market crashes',
          ],
          correct: 1,
        },
      ],
    },
    {
      id: 3,
      category: 'business',
      categoryLabel: 'Business',
      title: 'Toyota Restructures Global Supply Chain for EV Shift',
      titleJp: 'トヨタ、EVシフトに向けグローバルサプライチェーンを再編',
      date: 'Apr 14, 2026',
      duration: 165,
      level: 'Standard',
      easy: false,
      thumbnail: 'car',
      narrator: 'Australian English',
      paragraphs: [
        {
          en: 'Toyota Motor Corp. unveiled a comprehensive <kw data-meaning="再編">restructuring</kw> of its global <kw data-meaning="サプライチェーン">supply chain</kw> network, aiming to accelerate its transition to electric vehicles while maintaining profitability in traditional segments.',
          jp: 'トヨタ自動車は、従来部門の収益性を維持しながら電気自動車への移行を加速することを目的として、グローバルサプライチェーンネットワークの包括的な再編を発表した。',
        },
        {
          en: 'The plan involves consolidating battery production in three regional hubs, located in Japan, the United States, and Europe. Each hub will serve nearby markets to reduce <kw data-meaning="物流コスト">logistics costs</kw> and shorten <kw data-meaning="リードタイム">lead times</kw>.',
          jp: '計画には、日本、米国、欧州の3つの地域拠点にバッテリー生産を集約することが含まれる。各拠点は近隣市場に供給し、物流コストの削減とリードタイムの短縮を図る。',
        },
        {
          en: 'Toyota will invest over 4 trillion yen in the initiative through 2030, with roughly half allocated to <kw data-meaning="設備投資">capital expenditure</kw> for new plants. The automaker also plans to strengthen partnerships with local suppliers in each region.',
          jp: 'トヨタは2030年までにこの取り組みに4兆円以上を投資し、その約半分を新工場の設備投資に割り当てる。同社はまた、各地域の現地サプライヤーとのパートナーシップ強化も計画している。',
        },
      ],
      keywords: [
        { word: 'restructuring', meaning: '再編' },
        { word: 'supply chain', meaning: 'サプライチェーン' },
        { word: 'logistics costs', meaning: '物流コスト' },
        { word: 'lead times', meaning: 'リードタイム' },
        { word: 'capital expenditure', meaning: '設備投資' },
      ],
      quiz: [
        {
          q: 'How many regional battery hubs is Toyota establishing?',
          options: ['Two', 'Three', 'Four', 'Five'],
          correct: 1,
        },
        {
          q: 'What is the total investment planned through 2030?',
          options: ['1 trillion yen', '2 trillion yen', 'Over 4 trillion yen', '10 trillion yen'],
          correct: 2,
        },
        {
          q: 'What are the regional hubs designed to reduce?',
          options: ['Taxes', 'Logistics costs and lead times', 'Labor costs', 'Marketing expenses'],
          correct: 1,
        },
      ],
    },
    {
      id: 4,
      category: 'world',
      categoryLabel: 'World',
      title: 'ASEAN Leaders Push for Regional Digital Economy Framework',
      titleJp: 'ASEAN首脳、地域デジタル経済枠組みを推進',
      date: 'Apr 14, 2026',
      duration: 155,
      level: 'Standard',
      easy: false,
      thumbnail: 'world',
      narrator: 'American English',
      paragraphs: [
        {
          en: 'Leaders from the Association of Southeast Asian Nations agreed to accelerate negotiations on a regional <kw data-meaning="デジタル経済">digital economy</kw> framework, aiming to boost <kw data-meaning="越境">cross-border</kw> data flows and e-commerce integration.',
          jp: '東南アジア諸国連合（ASEAN）の首脳は、地域デジタル経済枠組みに関する交渉を加速させることに合意し、越境データフローと電子商取引の統合を促進することを目指している。',
        },
        {
          en: 'The proposed agreement is expected to add up to 2 trillion dollars to regional GDP by 2030. It covers <kw data-meaning="データガバナンス">data governance</kw>, digital payments, and cybersecurity cooperation.',
          jp: '提案されている協定は、2030年までに地域GDPに最大2兆ドルを追加すると予想されている。データガバナンス、デジタル決済、サイバーセキュリティ協力をカバーする。',
        },
      ],
      keywords: [
        { word: 'digital economy', meaning: 'デジタル経済' },
        { word: 'cross-border', meaning: '越境' },
        { word: 'data governance', meaning: 'データガバナンス' },
      ],
      quiz: [
        {
          q: 'What is the projected GDP boost by 2030?',
          options: ['500 billion dollars', '1 trillion dollars', 'Up to 2 trillion dollars', '5 trillion dollars'],
          correct: 2,
        },
        {
          q: 'Which area is NOT mentioned in the framework?',
          options: ['Data governance', 'Digital payments', 'Agricultural subsidies', 'Cybersecurity'],
          correct: 2,
        },
        {
          q: 'What do the leaders want to boost?',
          options: [
            'Cross-border data flows',
            'Oil production',
            'Tourism only',
            'Military cooperation',
          ],
          correct: 0,
        },
      ],
    },
    {
      id: 5,
      category: 'society',
      categoryLabel: 'Society',
      title: 'Remote Work Rebounds in Japanese Firms as Productivity Rises',
      titleJp: '日本企業でリモートワーク回帰、生産性向上で',
      date: 'Apr 13, 2026',
      duration: 125,
      level: 'Easy',
      easy: true,
      thumbnail: 'laptop',
      narrator: 'Canadian English',
      paragraphs: [
        {
          en: 'More Japanese companies are bringing back <kw data-meaning="リモートワーク">remote work</kw> policies. A new survey shows that <kw data-meaning="生産性">productivity</kw> has actually improved for many teams.',
          jp: 'より多くの日本企業がリモートワーク方針を復活させている。新しい調査では、多くのチームで生産性が実際に向上していることが示されている。',
        },
        {
          en: 'After the pandemic, many firms required workers to return to the office. But now, younger employees are asking for more <kw data-meaning="柔軟性">flexibility</kw>. Companies that offer hybrid models are attracting better talent.',
          jp: 'パンデミック後、多くの企業は従業員にオフィス復帰を求めた。しかし現在、若い従業員がより多くの柔軟性を求めている。ハイブリッドモデルを提供する企業は、より優秀な人材を引き付けている。',
        },
      ],
      keywords: [
        { word: 'remote work', meaning: 'リモートワーク' },
        { word: 'productivity', meaning: '生産性' },
        { word: 'flexibility', meaning: '柔軟性' },
      ],
      quiz: [
        {
          q: 'What does the new survey show about productivity?',
          options: ['It decreased', 'It stayed the same', 'It improved', 'It was not measured'],
          correct: 2,
        },
        {
          q: 'Who is asking for more flexibility?',
          options: ['Managers', 'Younger employees', 'Foreign workers', 'Part-timers'],
          correct: 1,
        },
        {
          q: 'What do companies with hybrid models attract?',
          options: ['Lower costs', 'Better talent', 'More customers', 'Government subsidies'],
          correct: 1,
        },
      ],
    },
  ];

  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(a => a.category === selectedCategory);

  const bookmarkedArticles = articles.filter(a => bookmarks.includes(a.id));

  // Simulated audio playback
  useEffect(() => {
    if (isPlaying && selectedArticle) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          const next = prev + (0.1 * playbackRate);
          if (next >= selectedArticle.duration) {
            setIsPlaying(false);
            return selectedArticle.duration;
          }
          return next;
        });
      }, 100);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, playbackRate, selectedArticle]);

  const toggleBookmark = (id) => {
    setBookmarks(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleKeywordClick = (word, meaning, e) => {
    e.stopPropagation();
    setSelectedKeyword({ word, meaning });
  };

  const saveToMemo = () => {
    if (selectedKeyword && !memos.find(m => m.word === selectedKeyword.word)) {
      setMemos(prev => [...prev, {
        id: Date.now(),
        word: selectedKeyword.word,
        meaning: selectedKeyword.meaning,
        articleTitle: selectedArticle.title,
      }]);
    }
    setSelectedKeyword(null);
  };

  const renderParagraph = (para, idx) => {
    const parseKeywords = (text) => {
      const parts = [];
      const regex = /<kw data-meaning="([^"]+)">([^<]+)<\/kw>/g;
      let lastIndex = 0;
      let match;
      let key = 0;
      while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) {
          parts.push(<span key={key++}>{text.slice(lastIndex, match.index)}</span>);
        }
        const meaning = match[1];
        const word = match[2];
        parts.push(
          <button
            key={key++}
            onClick={(e) => handleKeywordClick(word, meaning, e)}
            className="text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 hover:bg-blue-50 transition-colors font-medium cursor-pointer"
            style={{ background: 'transparent', border: 'none', padding: 0, fontFamily: 'inherit', fontSize: 'inherit' }}
          >
            {word}
          </button>
        );
        lastIndex = regex.lastIndex;
      }
      if (lastIndex < text.length) {
        parts.push(<span key={key++}>{text.slice(lastIndex)}</span>);
      }
      return parts;
    };

    return (
      <div key={idx} className="mb-8 group">
        {(displayMode === 'english' || displayMode === 'both') && (
          <p className="text-[17px] leading-[1.9] text-neutral-900 mb-3 font-serif tracking-wide">
            <span className="inline-block w-6 h-6 mr-3 text-xs font-sans font-bold text-neutral-400 bg-neutral-100 rounded-full text-center leading-6 align-middle">
              {idx + 1}
            </span>
            {parseKeywords(para.en)}
          </p>
        )}
        {(displayMode === 'japanese' || displayMode === 'both') && (
          <p className="text-[15px] leading-[1.9] text-neutral-600 pl-9 border-l-2 border-neutral-200 ml-2">
            {para.jp}
          </p>
        )}
      </div>
    );
  };

  // HOME VIEW
  if (currentView === 'home') {
    return (
      <div className="min-h-screen bg-[#faf8f3]" style={{ fontFamily: "'Noto Sans JP', system-ui, sans-serif" }}>
        {/* Header */}
        <header className="sticky top-0 z-40 bg-[#faf8f3]/95 backdrop-blur-sm border-b border-neutral-200">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden p-2 hover:bg-neutral-100 rounded"
              >
                <Menu size={20} />
              </button>
              <div className="flex items-baseline gap-2">
                <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  Liss<span className="text-red-600">N</span>
                </h1>
                <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest">Business English</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-neutral-100 rounded transition-colors">
                <Search size={18} className="text-neutral-600" />
              </button>
              <button
                onClick={() => setCurrentView('bookmarks')}
                className="p-2 hover:bg-neutral-100 rounded transition-colors relative"
              >
                <Bookmark size={18} className="text-neutral-600" />
                {bookmarks.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-600 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                    {bookmarks.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setCurrentView('memos')}
                className="p-2 hover:bg-neutral-100 rounded transition-colors relative"
              >
                <StickyNote size={18} className="text-neutral-600" />
                {memos.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-600 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                    {memos.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Hero Section */}
          <div className="mb-10 pb-8 border-b border-neutral-300">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-red-600 mb-3">
                  — Today's Briefing · {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  Listen your way to<br />
                  <span className="italic text-red-700">fluent business English.</span>
                </h2>
                <p className="text-neutral-600 max-w-xl leading-relaxed">
                  毎朝配信される日経のニュースを、ネイティブの音声と日英対訳で。通勤時間がそのまま英語学習の時間に変わります。
                </p>
              </div>
              <div className="flex gap-6 text-sm">
                <div>
                  <div className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>5</div>
                  <div className="text-[10px] uppercase tracking-wider text-neutral-500">Daily Articles</div>
                </div>
                <div>
                  <div className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>1,500+</div>
                  <div className="text-[10px] uppercase tracking-wider text-neutral-500">Archive</div>
                </div>
                <div>
                  <div className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>5x</div>
                  <div className="text-[10px] uppercase tracking-wider text-neutral-500">Speed Options</div>
                </div>
              </div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-8 flex gap-2 overflow-x-auto pb-2 -mx-6 px-6">
            {categories.map(cat => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap text-sm transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-neutral-900 text-white'
                      : 'bg-white border border-neutral-200 text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  <Icon size={14} />
                  <span className="font-medium">{cat.name}</span>
                  <span className="text-[11px] opacity-70">{cat.jp}</span>
                </button>
              );
            })}
          </div>

          {/* Featured Article */}
          {filteredArticles.length > 0 && (
            <article
              onClick={() => { setSelectedArticle(filteredArticles[0]); setCurrentView('article'); setCurrentTime(0); setIsPlaying(false); setShowQuiz(false); setQuizSubmitted(false); setQuizAnswers({}); }}
              className="mb-10 bg-white border border-neutral-200 hover:border-neutral-400 transition-all cursor-pointer group overflow-hidden"
            >
              <div className="grid md:grid-cols-5 gap-0">
                <div className="md:col-span-2 aspect-[4/3] md:aspect-auto bg-gradient-to-br from-red-700 via-red-800 to-neutral-900 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 11px)`,
                  }} />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <div className="text-[10px] font-mono uppercase tracking-widest mb-2 opacity-80">Featured</div>
                    <div className="text-5xl md:text-7xl font-bold leading-none opacity-90" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {filteredArticles[0].date.split(' ')[1].replace(',', '')}
                    </div>
                  </div>
                  <div className="absolute top-6 right-6 text-white/80 text-xs uppercase tracking-wider font-mono">
                    {filteredArticles[0].categoryLabel}
                  </div>
                </div>
                <div className="md:col-span-3 p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-3 text-[11px] uppercase tracking-wider text-neutral-500 font-mono">
                      <span>{filteredArticles[0].date}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1"><Clock size={11} />{formatTime(filteredArticles[0].duration)}</span>
                      <span>·</span>
                      <span className={filteredArticles[0].easy ? 'text-green-700' : 'text-neutral-700'}>
                        {filteredArticles[0].easy ? '♪ Easy LissN' : filteredArticles[0].level}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-3 group-hover:text-red-700 transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {filteredArticles[0].title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                      {filteredArticles[0].titleJp}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <Volume2 size={14} />
                      {filteredArticles[0].narrator}
                    </div>
                    <div className="flex items-center gap-1 text-sm font-medium text-neutral-900 group-hover:gap-2 transition-all">
                      Listen Now <ChevronRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Article Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {filteredArticles.slice(1).map(article => (
              <article
                key={article.id}
                onClick={() => { setSelectedArticle(article); setCurrentView('article'); setCurrentTime(0); setIsPlaying(false); setShowQuiz(false); setQuizSubmitted(false); setQuizAnswers({}); }}
                className="bg-white border border-neutral-200 hover:border-neutral-900 transition-all cursor-pointer group p-6"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-red-700">
                    {article.categoryLabel}
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleBookmark(article.id); }}
                    className="text-neutral-400 hover:text-neutral-900 transition-colors"
                  >
                    {bookmarks.includes(article.id) ? <BookmarkCheck size={16} className="text-red-700 fill-red-700" /> : <Bookmark size={16} />}
                  </button>
                </div>
                <h3 className="text-lg font-bold leading-snug mb-2 group-hover:text-red-700 transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {article.title}
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed mb-4">
                  {article.titleJp}
                </p>
                <div className="flex items-center justify-between text-[11px] text-neutral-500 font-mono">
                  <div className="flex items-center gap-3">
                    <span>{article.date}</span>
                    <span className="flex items-center gap-1"><Clock size={10} />{formatTime(article.duration)}</span>
                  </div>
                  <span className={article.easy ? 'text-green-700' : ''}>
                    {article.easy ? '♪ Easy' : article.level}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <footer className="border-t border-neutral-200 py-6 text-center text-xs text-neutral-500">
          <div className="max-w-6xl mx-auto px-6">
            LissN-inspired demo · 日経LissN風デモアプリ · 全ての記事・音声・データはデモ用
          </div>
        </footer>
      </div>
    );
  }

  // BOOKMARKS VIEW
  if (currentView === 'bookmarks') {
    return (
      <div className="min-h-screen bg-[#faf8f3]" style={{ fontFamily: "'Noto Sans JP', system-ui, sans-serif" }}>
        <header className="sticky top-0 z-40 bg-[#faf8f3]/95 backdrop-blur-sm border-b border-neutral-200">
          <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentView('home')}
              className="flex items-center gap-2 text-sm hover:text-red-700 transition-colors"
            >
              <ChevronRight size={16} className="rotate-180" />
              Back to Today
            </button>
            <h1 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Bookmarks
            </h1>
            <div className="w-20" />
          </div>
        </header>
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="text-xs font-mono uppercase tracking-widest text-red-600 mb-2">
            — Saved Articles
          </div>
          <h2 className="text-4xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Your Reading List
          </h2>
          <p className="text-neutral-600 mb-10">ブックマークした記事 · {bookmarkedArticles.length} articles</p>
          
          {bookmarkedArticles.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-neutral-300">
              <Bookmark size={40} className="mx-auto text-neutral-300 mb-4" />
              <p className="text-neutral-500">No bookmarks yet. Start saving articles you want to revisit.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookmarkedArticles.map(article => (
                <article
                  key={article.id}
                  onClick={() => { setSelectedArticle(article); setCurrentView('article'); setCurrentTime(0); setIsPlaying(false); setShowQuiz(false); setQuizSubmitted(false); setQuizAnswers({}); }}
                  className="bg-white border border-neutral-200 hover:border-neutral-900 p-5 cursor-pointer transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-red-700 mb-2">
                        {article.categoryLabel} · {article.date}
                      </div>
                      <h3 className="font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.15rem' }}>
                        {article.title}
                      </h3>
                      <p className="text-sm text-neutral-500">{article.titleJp}</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleBookmark(article.id); }}
                      className="text-red-700 hover:text-red-900 ml-4"
                    >
                      <BookmarkCheck size={18} className="fill-red-700" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // MEMOS VIEW
  if (currentView === 'memos') {
    return (
      <div className="min-h-screen bg-[#faf8f3]" style={{ fontFamily: "'Noto Sans JP', system-ui, sans-serif" }}>
        <header className="sticky top-0 z-40 bg-[#faf8f3]/95 backdrop-blur-sm border-b border-neutral-200">
          <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentView('home')}
              className="flex items-center gap-2 text-sm hover:text-red-700 transition-colors"
            >
              <ChevronRight size={16} className="rotate-180" />
              Back to Today
            </button>
            <h1 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Vocabulary Notes
            </h1>
            <div className="w-20" />
          </div>
        </header>
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="text-xs font-mono uppercase tracking-widest text-red-600 mb-2">
            — Your Keyword Collection
          </div>
          <h2 className="text-4xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Vocabulary Notebook
          </h2>
          <p className="text-neutral-600 mb-10">メモした単語 · {memos.length} words</p>

          {memos.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-neutral-300">
              <StickyNote size={40} className="mx-auto text-neutral-300 mb-4" />
              <p className="text-neutral-500">Tap blue keywords in articles to save them here.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-3">
              {memos.map(memo => (
                <div key={memo.id} className="bg-white border-l-4 border-red-700 border border-neutral-200 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-lg font-bold text-blue-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {memo.word}
                    </div>
                    <button
                      onClick={() => setMemos(memos.filter(m => m.id !== memo.id))}
                      className="text-neutral-400 hover:text-red-600 text-xs"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <div className="text-sm text-neutral-900 mb-2 font-medium">{memo.meaning}</div>
                  <div className="text-[10px] text-neutral-500 uppercase tracking-wider font-mono truncate">
                    from: {memo.articleTitle}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ARTICLE VIEW
  if (currentView === 'article' && selectedArticle) {
    const progress = (currentTime / selectedArticle.duration) * 100;

    return (
      <div className="min-h-screen bg-[#faf8f3] pb-32" style={{ fontFamily: "'Noto Sans JP', system-ui, sans-serif" }}>
        {/* Header */}
        <header className="sticky top-0 z-40 bg-[#faf8f3]/95 backdrop-blur-sm border-b border-neutral-200">
          <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentView('home')}
              className="flex items-center gap-2 text-sm hover:text-red-700 transition-colors"
            >
              <ChevronRight size={16} className="rotate-180" />
              Today's Briefing
            </button>
            <button
              onClick={() => toggleBookmark(selectedArticle.id)}
              className="p-2 hover:bg-neutral-100 rounded transition-colors"
            >
              {bookmarks.includes(selectedArticle.id) ? (
                <BookmarkCheck size={18} className="text-red-700 fill-red-700" />
              ) : (
                <Bookmark size={18} className="text-neutral-600" />
              )}
            </button>
          </div>
        </header>

        <article className="max-w-3xl mx-auto px-6 py-10">
          {/* Article Header */}
          <div className="mb-8 pb-6 border-b border-neutral-300">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-red-700 mb-4">
              — {selectedArticle.categoryLabel}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              {selectedArticle.title}
            </h1>
            <p className="text-lg text-neutral-600 mb-6">{selectedArticle.titleJp}</p>
            <div className="flex items-center gap-4 text-[11px] uppercase tracking-wider text-neutral-500 font-mono flex-wrap">
              <span>{selectedArticle.date}</span>
              <span className="w-1 h-1 bg-neutral-400 rounded-full" />
              <span className="flex items-center gap-1"><Clock size={11} />{formatTime(selectedArticle.duration)}</span>
              <span className="w-1 h-1 bg-neutral-400 rounded-full" />
              <span className="flex items-center gap-1"><Volume2 size={11} />{selectedArticle.narrator}</span>
              <span className="w-1 h-1 bg-neutral-400 rounded-full" />
              <span className={selectedArticle.easy ? 'text-green-700' : ''}>
                {selectedArticle.easy ? '♪ Easy LissN' : selectedArticle.level}
              </span>
            </div>
          </div>

          {/* Display Mode Switcher */}
          <div className="mb-8 flex items-center gap-2 bg-white border border-neutral-200 p-1 rounded-full w-fit">
            <button
              onClick={() => setDisplayMode('english')}
              className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
                displayMode === 'english' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setDisplayMode('japanese')}
              className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
                displayMode === 'japanese' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              日本語
            </button>
            <button
              onClick={() => setDisplayMode('both')}
              className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
                displayMode === 'both' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              EN + 日本語
            </button>
          </div>

          {/* Tip Banner */}
          <div className="mb-8 bg-blue-50 border-l-4 border-blue-700 px-4 py-3 text-xs text-blue-900">
            <strong>Tip:</strong> 青色のキーワードをタップすると日本語の意味が表示されます。「メモに保存」で後で復習できます。
          </div>

          {/* Paragraphs */}
          <div className="mb-12">
            {selectedArticle.paragraphs.map((para, idx) => renderParagraph(para, idx))}
          </div>

          {/* Keywords Summary */}
          <div className="mb-12 bg-white border border-neutral-200 p-6">
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-red-700 mb-3">
              — Keywords in this article
            </div>
            <div className="grid md:grid-cols-2 gap-2">
              {selectedArticle.keywords.map((kw, idx) => (
                <div key={idx} className="flex items-baseline gap-3 py-1 border-b border-neutral-100">
                  <span className="text-blue-800 font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>{kw.word}</span>
                  <span className="text-sm text-neutral-600">{kw.meaning}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quiz Section */}
          <div className="mb-12">
            {!showQuiz ? (
              <button
                onClick={() => setShowQuiz(true)}
                className="w-full bg-neutral-900 text-white py-5 hover:bg-red-700 transition-colors group"
              >
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-70 mb-1">— Test Your Understanding</div>
                <div className="text-lg font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Take the 3-Question Quiz →
                </div>
              </button>
            ) : (
              <div className="bg-white border border-neutral-900 p-6">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-red-700 mb-2">
                  — Comprehension Check · 理解度テスト
                </div>
                <h3 className="text-xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Three Questions
                </h3>
                <div className="space-y-6">
                  {selectedArticle.quiz.map((q, qIdx) => (
                    <div key={qIdx}>
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-xs font-mono text-red-700">Q{qIdx + 1}</span>
                        <p className="font-medium text-sm leading-relaxed">{q.q}</p>
                      </div>
                      <div className="space-y-2 ml-6">
                        {q.options.map((opt, oIdx) => {
                          const isSelected = quizAnswers[qIdx] === oIdx;
                          const isCorrect = oIdx === q.correct;
                          const showResult = quizSubmitted;
                          return (
                            <button
                              key={oIdx}
                              onClick={() => !quizSubmitted && setQuizAnswers({ ...quizAnswers, [qIdx]: oIdx })}
                              disabled={quizSubmitted}
                              className={`w-full text-left px-4 py-2.5 text-sm border transition-all flex items-center justify-between ${
                                showResult && isCorrect
                                  ? 'bg-green-50 border-green-700 text-green-900'
                                  : showResult && isSelected && !isCorrect
                                  ? 'bg-red-50 border-red-700 text-red-900'
                                  : isSelected
                                  ? 'bg-neutral-900 text-white border-neutral-900'
                                  : 'bg-white border-neutral-200 hover:border-neutral-900'
                              }`}
                            >
                              <span>{String.fromCharCode(65 + oIdx)}. {opt}</span>
                              {showResult && isCorrect && <CheckCircle2 size={16} />}
                              {showResult && isSelected && !isCorrect && <XCircle size={16} />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
                {!quizSubmitted ? (
                  <button
                    onClick={() => setQuizSubmitted(true)}
                    disabled={Object.keys(quizAnswers).length < 3}
                    className="mt-6 w-full bg-red-700 text-white py-3 font-medium hover:bg-red-800 transition-colors disabled:bg-neutral-300 disabled:cursor-not-allowed"
                  >
                    Submit Answers
                  </button>
                ) : (
                  <div className="mt-6 p-4 bg-neutral-50 border border-neutral-200 text-center">
                    <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-1">Score</div>
                    <div className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {Object.keys(quizAnswers).filter(k => quizAnswers[k] === selectedArticle.quiz[k].correct).length} / 3
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </article>

        {/* Keyword Popup */}
        {selectedKeyword && (
          <div
            className="fixed inset-0 bg-black/40 z-50 flex items-end md:items-center justify-center p-4"
            onClick={() => setSelectedKeyword(null)}
          >
            <div
              className="bg-white max-w-md w-full p-6 border-t-4 border-red-700 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-red-700 mb-2">— Keyword</div>
              <div className="text-3xl font-bold mb-2 text-blue-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                {selectedKeyword.word}
              </div>
              <div className="text-lg text-neutral-900 mb-6 leading-relaxed">
                {selectedKeyword.meaning}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={saveToMemo}
                  className="flex-1 bg-neutral-900 text-white py-3 text-sm font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                >
                  <StickyNote size={14} />
                  Save to Memo
                </button>
                <button
                  onClick={() => setSelectedKeyword(null)}
                  className="px-6 py-3 border border-neutral-300 text-sm hover:bg-neutral-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Audio Player (Fixed Bottom) */}
        <div className="fixed bottom-0 left-0 right-0 bg-neutral-900 text-white border-t-2 border-red-700 z-30">
          <div
            className="h-1 bg-neutral-700 cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pct = (e.clientX - rect.left) / rect.width;
              setCurrentTime(pct * selectedArticle.duration);
            }}
          >
            <div
              className="h-full bg-red-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="max-w-3xl mx-auto px-6 py-3 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentTime(Math.max(0, currentTime - 10))}
                className="p-2 hover:bg-neutral-800 rounded-full transition-colors"
                title="Rewind 10s"
              >
                <RotateCcw size={18} />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-11 h-11 bg-red-700 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
              >
                {isPlaying ? <Pause size={18} fill="white" /> : <Play size={18} fill="white" className="ml-0.5" />}
              </button>
              <button
                onClick={() => setCurrentTime(Math.min(selectedArticle.duration, currentTime + 10))}
                className="p-2 hover:bg-neutral-800 rounded-full transition-colors"
                title="Forward 10s"
              >
                <RotateCw size={18} />
              </button>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-wider opacity-60 truncate">
                Now Playing
              </div>
              <div className="text-xs font-medium truncate">
                {selectedArticle.title}
              </div>
            </div>
            <div className="text-[11px] font-mono opacity-70 tabular-nums hidden sm:block">
              {formatTime(currentTime)} / {formatTime(selectedArticle.duration)}
            </div>
            <div className="flex items-center gap-1 bg-neutral-800 rounded-full p-0.5">
              {[0.7, 1.0, 1.2, 1.5, 2.0].map(rate => (
                <button
                  key={rate}
                  onClick={() => setPlaybackRate(rate)}
                  className={`px-2 py-1 text-[10px] font-mono font-bold rounded-full transition-colors ${
                    playbackRate === rate ? 'bg-red-700 text-white' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default LissNApp;
