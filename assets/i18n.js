/* BunnyEra site i18n — English is the source language in each HTML file.
   Missing keys fall back to the English text already in the markup. */
(function () {
  var STORE_KEY = 'bunnyera_lang';

  var DICT = {
    'zh-CN': {
      'page.title': 'BunnyEra LLC | 跨境电商运营与数字服务',
      'nav.home': '首页', 'nav.services': '服务', 'nav.process': '流程', 'nav.company': '公司', 'nav.contact': '联系', 'nav.cta': '联系我们', 'nav.faq': '常见问题',
      'hero.eyebrow': 'BunnyEra LLC · 美国怀俄明州 · 数字服务',
      'hero.h1': '为线上品牌与跨境卖家提供电商运营支持。',
      'hero.lead': 'BunnyEra LLC 是在美国注册的公司，为线上卖家提供选品调研、商品与内容制作、店铺页面支持及流程文档服务。所有工作按约定范围与报价，以数字化方式交付。',
      'hero.cta1': '查看服务', 'hero.cta2': '公司简介',
      'fact1.t': '注册主体', 'fact1.d': 'BunnyEra LLC，美国怀俄明州',
      'fact2.t': '交付方式', 'fact2.d': '远程交付数字化成果',
      'fact3.t': '响应时间', 'fact3.d': '1 个工作日内回复',
      'panel.title': '典型合作流程', 'panel.status': '可接单',
      'step1.t': '01 需求与范围', 'step1.d': '目标、渠道、平台与时间安排', 'step1.tag': '确认',
      'step2.t': '02 内容制作', 'step2.d': '调研、文案、页面内容与模板', 'step2.tag': '执行',
      'step3.t': '03 审核修改', 'step3.d': '在约定范围内进行结构化修改', 'step3.tag': '修改',
      'step4.t': '04 成果交付', 'step4.d': '交付最终文件与落地说明', 'step4.tag': '交付',
      'svc.h2': '服务内容',
      'svc.p': '面向线上卖家、小型品牌与电商团队的服务项目。每个项目在开工前均以书面形式确认范围。',
      'svc1.t': '电商运营支持', 'svc1.d': '商品资料整理、上架结构规划、类目组织、标题与属性优化、店铺内容维护。',
      'svc2.t': '选品调研与市场分析', 'svc2.d': '竞品与价格核对、类目筛选、关键词与需求分析、书面机会点总结。',
      'svc3.t': '商品与营销内容', 'svc3.d': '产品描述、广告文案、邮件文案、社媒配文、短视频脚本与活动简报。',
      'svc4.t': '网站与店铺页面支持', 'svc4.d': '企业站文案、落地页与商品页、FAQ、联系页与政策页撰写，以及基础页面修正。',
      'svc5.t': '客服话术模板', 'svc5.d': '售前咨询、物流进度、退换货与售后跟进的回复模板。',
      'svc6.t': '流程文档与自动化配置', 'svc6.d': '流程梳理、检查清单、SOP 文档，以及面向重复性任务的 AI 辅助流程配置。',
      'proc.h2': '项目如何推进', 'proc.p': '三个步骤，均以书面确认，双方清楚交付内容与时间。',
      'proc1.t': '1 · 范围与报价', 'proc1.d': '了解目标、渠道与时间，随后书面确认交付物、价格与交付日期。',
      'proc2.t': '2 · 内容制作', 'proc2.d': '按约定时间完成材料制作并提交草稿供您审核。',
      'proc3.t': '3 · 修改与交付', 'proc3.d': '完成包含在内的修改，交付最终文件，并提供简短落地指引。',
      'comp.h2': '业务边界说明',
      'comp.p': '为确保合作清晰，以下为我们承接与不承接的业务范围。',
      'comp.i1': '我们仅提供企业与数字服务，按服务费开具发票。',
      'comp.i2': '我们不提供银行、资金划转、货币兑换、汇款、投资或支付处理服务。',
      'comp.i3': '我们不出售受监管的金融产品，也不代客户保管资金。',
      'comp.i4': '客户资料仅用于完成已约定的工作。',
      'det.h2': '公司信息', 'det.p': '供客户、合作伙伴与审核团队核验的业务信息。',
      'det.legal': '法定名称', 'det.entity': '主体类型', 'det.addr': '注册地址',
      'det.cat': '经营范围', 'det.site': '网站', 'det.email': '邮箱',
      'det.phone.us': '电话（美国）', 'det.phone.hk': '电话（香港）',
      'det.more': '查看完整公司简介 →',
      'faq.h2': '常见问题',
      'faq.p': '以下是客户与审核方最常询问的问题。',
      'faq.q1': '你们交付什么？', 'faq.a1': '书面的数字化成果：调研文档、商品与营销文案、网站页面内容、话术模板与流程文档。',
      'faq.q2': '价格如何确定？', 'faq.a2': '按项目单独报价，依据工作范围、数量与周期确定，开工前以书面形式确认。',
      'faq.q3': '如何开始合作？', 'faq.a3': '发送邮件说明公司名称、网站、所需服务与时间安排，我们在 1 个工作日内回复。',
      'faq.q4': '你们会处理资金或支付吗？', 'faq.a4': '不会。我们仅开具服务发票，不保管也不划转客户资金。',
      'ct.h2': '联系我们',
      'ct.p': '服务咨询、报价或资质核验，请发邮件至下方地址，我们在 1 个工作日内回复。',
      'ct.cardT': '建议在邮件中说明', 'ct.cardP': '提供以下信息可帮助我们准确报价。',
      'ct.i1': '公司名称与网站', 'ct.i2': '所需服务内容', 'ct.i3': '目标市场或销售渠道', 'ct.i4': '预计时间安排',
      'ct.cta': '发送邮件',
      'ft.tag': '电商运营支持与数字服务。', 'ft.rights': '© 2026 BunnyEra LLC。保留所有权利。',
      'ft.phone': '美国电话',
      'c.title': '公司简介 | BunnyEra LLC',
      'c.h1': '公司简介',
      'c.lead': 'BunnyEra LLC 是一家美国有限责任公司，为线上卖家提供电商运营支持与数字服务。',
      'c.who.h2': '我们是谁',
      'c.who.p1': 'BunnyEra LLC 注册于美国怀俄明州。我们服务的对象是线上卖家、小型品牌与电商团队——他们需要运营支持，但不必为此组建完整的内部团队。',
      'c.who.p2': '我们的工作务实且以文档为载体：调研笔记、商品与营销文案、网站页面内容、客服模板与流程文档。项目按单报价，远程交付。',
      'c.do.h2': '服务范围', 'c.do.p': '以下为我们常规承接的服务项目，除此之外的内容另行书面约定。',
      'c.do.i1': '电商店铺运营支持：商品资料、上架结构、类目与标题优化',
      'c.do.i2': '选品与竞品调研、定价核对、书面机会点总结',
      'c.do.i3': '商品描述、广告与邮件文案、社媒与短视频内容',
      'c.do.i4': '企业网站与店铺页面内容、FAQ 与政策页撰写',
      'c.do.i5': '客服话术模板、SOP 与流程文档、AI 辅助流程配置',
      'c.op.h2': '我们的运作方式', 'c.op.p': '合作规模可控、有据可查、全程书面化。',
      'c.op.i1': '按项目报价，开工前确认交付物与日期。',
      'c.op.i2': '通过邮件与共享文档远程交付，不涉及实物商品运输。',
      'c.op.i3': '按服务费开具发票，不保管也不划转客户资金。',
      'c.det.h2': '工商登记信息', 'c.det.p': '以下信息可供客户、合作伙伴与平台审核团队核验。',
      'c.comp.h2': '合规声明',
      'c.comp.p1': 'BunnyEra LLC 从事电商运营支持与数字内容服务，业务收入来自服务费。',
      'c.comp.p2': '我们不从事银行、支付处理、货币兑换、汇款或投资业务，不出售受监管的金融产品，也不代客户持有资金。',
      'c.comp.p3': '如需补充文件用于资质或账户审核，请通过下方邮箱联系我们。',
      'c.ct.h2': '联系', 'c.ct.p': '业务咨询、报价请求或资质核验，请发送邮件，我们在 1 个工作日内回复。',
      'c.ct.cta': '发送邮件'
    },

    'zh-TW': {
      'page.title': 'BunnyEra LLC | 跨境電商營運與數位服務',
      'nav.home': '首頁', 'nav.services': '服務', 'nav.process': '流程', 'nav.company': '公司', 'nav.contact': '聯絡', 'nav.cta': '聯絡我們', 'nav.faq': '常見問題',
      'hero.eyebrow': 'BunnyEra LLC · 美國懷俄明州 · 數位服務',
      'hero.h1': '為線上品牌與跨境賣家提供電商營運支援。',
      'hero.lead': 'BunnyEra LLC 為在美國註冊的公司，為線上賣家提供選品研究、商品與內容製作、店鋪頁面支援及流程文件服務。所有工作依約定範圍與報價，以數位方式交付。',
      'hero.cta1': '查看服務', 'hero.cta2': '公司簡介',
      'fact1.t': '登記主體', 'fact1.d': 'BunnyEra LLC，美國懷俄明州',
      'fact2.t': '交付方式', 'fact2.d': '遠端交付數位成果',
      'fact3.t': '回應時間', 'fact3.d': '1 個工作日內回覆',
      'panel.title': '典型合作流程', 'panel.status': '可接單',
      'step1.t': '01 需求與範圍', 'step1.d': '目標、通路、平台與時程', 'step1.tag': '確認',
      'step2.t': '02 內容製作', 'step2.d': '研究、文案、頁面內容與範本', 'step2.tag': '執行',
      'step3.t': '03 審閱修改', 'step3.d': '於約定範圍內進行結構化修改', 'step3.tag': '修改',
      'step4.t': '04 成果交付', 'step4.d': '交付最終檔案與上線說明', 'step4.tag': '交付',
      'svc.h2': '服務內容',
      'svc.p': '面向線上賣家、小型品牌與電商團隊的服務項目。每個專案在開工前均以書面確認範圍。',
      'svc1.t': '電商營運支援', 'svc1.d': '商品資料整理、上架結構規劃、類目組織、標題與屬性優化、店鋪內容維護。',
      'svc2.t': '選品研究與市場分析', 'svc2.d': '競品與價格核對、類目篩選、關鍵字與需求分析、書面機會點總結。',
      'svc3.t': '商品與行銷內容', 'svc3.d': '產品描述、廣告文案、電子郵件文案、社群貼文、短影音腳本與活動簡報。',
      'svc4.t': '網站與店鋪頁面支援', 'svc4.d': '企業網站文案、著陸頁與商品頁、FAQ、聯絡頁與政策頁撰寫，以及基礎頁面修正。',
      'svc5.t': '客服話術範本', 'svc5.d': '售前詢問、物流進度、退換貨與售後追蹤的回覆範本。',
      'svc6.t': '流程文件與自動化設定', 'svc6.d': '流程梳理、檢查清單、SOP 文件，以及面向重複性任務的 AI 輔助流程設定。',
      'proc.h2': '專案如何推進', 'proc.p': '三個步驟，均以書面確認，雙方清楚交付內容與時間。',
      'proc1.t': '1 · 範圍與報價', 'proc1.d': '了解目標、通路與時程，隨後書面確認交付物、價格與交付日期。',
      'proc2.t': '2 · 內容製作', 'proc2.d': '依約定時間完成材料製作並提交草稿供您審閱。',
      'proc3.t': '3 · 修改與交付', 'proc3.d': '完成包含在內的修改，交付最終檔案，並提供簡短上線指引。',
      'comp.h2': '業務範圍說明',
      'comp.p': '為確保合作清晰，以下為我們承接與不承接的業務範圍。',
      'comp.i1': '我們僅提供企業與數位服務，依服務費開立發票。',
      'comp.i2': '我們不提供銀行、資金移轉、貨幣兌換、匯款、投資或支付處理服務。',
      'comp.i3': '我們不出售受監管的金融商品，也不代客戶保管資金。',
      'comp.i4': '客戶資料僅用於完成已約定的工作。',
      'det.h2': '公司資訊', 'det.p': '供客戶、合作夥伴與審核團隊查驗的業務資訊。',
      'det.legal': '法定名稱', 'det.entity': '主體類型', 'det.addr': '登記地址',
      'det.cat': '營業範圍', 'det.site': '網站', 'det.email': '電子郵件',
      'det.phone.us': '電話（美國）', 'det.phone.hk': '電話（香港）',
      'det.more': '查看完整公司簡介 →',
      'faq.h2': '常見問題', 'faq.p': '以下是客戶與審核方最常詢問的問題。',
      'faq.q1': '你們交付什麼？', 'faq.a1': '書面的數位成果：研究文件、商品與行銷文案、網站頁面內容、話術範本與流程文件。',
      'faq.q2': '價格如何決定？', 'faq.a2': '依專案個別報價，取決於工作範圍、數量與時程，開工前以書面確認。',
      'faq.q3': '如何開始合作？', 'faq.a3': '來信說明公司名稱、網站、所需服務與時程，我們會在 1 個工作日內回覆。',
      'faq.q4': '你們會處理資金或支付嗎？', 'faq.a4': '不會。我們僅開立服務發票，不保管也不移轉客戶資金。',
      'ct.h2': '聯絡我們', 'ct.p': '服務諮詢、報價或資格查驗，請來信至下方地址，我們會在 1 個工作日內回覆。',
      'ct.cardT': '建議在信中說明', 'ct.cardP': '提供以下資訊可協助我們準確報價。',
      'ct.i1': '公司名稱與網站', 'ct.i2': '所需服務內容', 'ct.i3': '目標市場或銷售通路', 'ct.i4': '預計時程',
      'ct.cta': '寄送郵件',
      'ft.tag': '電商營運支援與數位服務。', 'ft.rights': '© 2026 BunnyEra LLC。保留所有權利。',
      'ft.phone': '美國電話',
      'c.title': '公司簡介 | BunnyEra LLC',
      'c.h1': '公司簡介',
      'c.lead': 'BunnyEra LLC 是一家美國有限責任公司，為線上賣家提供電商營運支援與數位服務。',
      'c.who.h2': '我們是誰',
      'c.who.p1': 'BunnyEra LLC 註冊於美國懷俄明州。我們服務線上賣家、小型品牌與電商團隊——他們需要營運支援，但不必為此建立完整的內部團隊。',
      'c.who.p2': '我們的工作務實且以文件為載體：研究筆記、商品與行銷文案、網站頁面內容、客服範本與流程文件。專案依單報價，遠端交付。',
      'c.do.h2': '服務範圍', 'c.do.p': '以下為我們常規承接的服務項目，除此之外的內容另行書面約定。',
      'c.do.i1': '電商店鋪營運支援：商品資料、上架結構、類目與標題優化',
      'c.do.i2': '選品與競品研究、價格核對、書面機會點總結',
      'c.do.i3': '商品描述、廣告與郵件文案、社群與短影音內容',
      'c.do.i4': '企業網站與店鋪頁面內容、FAQ 與政策頁撰寫',
      'c.do.i5': '客服話術範本、SOP 與流程文件、AI 輔助流程設定',
      'c.op.h2': '我們的運作方式', 'c.op.p': '合作規模可控、有據可查、全程書面化。',
      'c.op.i1': '依專案報價，開工前確認交付物與日期。',
      'c.op.i2': '透過電子郵件與共享文件遠端交付，不涉及實體商品運輸。',
      'c.op.i3': '依服務費開立發票，不保管也不移轉客戶資金。',
      'c.det.h2': '工商登記資訊', 'c.det.p': '以下資訊可供客戶、合作夥伴與平台審核團隊查驗。',
      'c.comp.h2': '合規聲明',
      'c.comp.p1': 'BunnyEra LLC 從事電商營運支援與數位內容服務，業務收入來自服務費。',
      'c.comp.p2': '我們不從事銀行、支付處理、貨幣兌換、匯款或投資業務，不出售受監管的金融商品，也不代客戶持有資金。',
      'c.comp.p3': '如需補充文件用於資格或帳戶審核，請透過下方電子郵件與我們聯繫。',
      'c.ct.h2': '聯絡', 'c.ct.p': '業務諮詢、報價請求或資格查驗，請寄送郵件，我們會在 1 個工作日內回覆。',
      'c.ct.cta': '寄送郵件'
    },

    'ja': {
      'page.title': 'BunnyEra LLC | 越境EC運営サポートとデジタルサービス',
      'nav.home': 'ホーム', 'nav.services': 'サービス', 'nav.process': '進め方', 'nav.company': '会社情報', 'nav.contact': 'お問い合わせ', 'nav.cta': 'お問い合わせ', 'nav.faq': 'よくある質問',
      'hero.eyebrow': 'BunnyEra LLC · 米国ワイオミング州 · デジタルサービス',
      'hero.h1': 'オンラインブランドと越境セラーのためのEC運営サポート。',
      'hero.lead': 'BunnyEra LLC は米国登記の会社で、オンラインセラー向けに商品リサーチ、商品・コンテンツ制作、ストアページ支援、業務フロー文書化を提供しています。作業は合意した範囲と見積もりに基づき、デジタルで納品します。',
      'hero.cta1': 'サービスを見る', 'hero.cta2': '会社概要',
      'fact1.t': '登記主体', 'fact1.d': 'BunnyEra LLC（米国ワイオミング州）',
      'fact2.t': '納品方法', 'fact2.d': 'デジタル成果物をリモート納品',
      'fact3.t': '返信時間', 'fact3.d': '1営業日以内',
      'panel.title': '標準的な進め方', 'panel.status': '受付中',
      'step1.t': '01 要件と範囲', 'step1.d': '目的・チャネル・プラットフォーム・時期', 'step1.tag': '確認',
      'step2.t': '02 制作', 'step2.d': 'リサーチ・コピー・ページ内容・テンプレート', 'step2.tag': '制作',
      'step3.t': '03 レビュー', 'step3.d': '合意範囲内での修正対応', 'step3.tag': '修正',
      'step4.t': '04 納品', 'step4.d': '最終ファイルと実装メモの提出', 'step4.tag': '納品',
      'svc.h2': 'サービス',
      'svc.p': 'オンラインセラー、小規模ブランド、ECチーム向けのサービスです。各案件は着手前に書面で範囲を確認します。',
      'svc1.t': 'EC運営サポート', 'svc1.d': '商品データ整理、出品構造の設計、カテゴリ整理、タイトル・属性の最適化、ストアコンテンツの保守。',
      'svc2.t': '商品リサーチと市場分析', 'svc2.d': '競合・価格調査、カテゴリ選定、キーワードと需要の整理、機会点の文書化。',
      'svc3.t': '商品・マーケティングコピー', 'svc3.d': '商品説明、広告コピー、メール文、SNS投稿文、ショート動画台本、キャンペーン概要。',
      'svc4.t': 'ウェブサイト・ストアページ支援', 'svc4.d': '企業サイトの文言、ランディング・商品ページ、FAQ、お問い合わせ・ポリシーページの作成と基本修正。',
      'svc5.t': 'カスタマーサポート用テンプレート', 'svc5.d': '購入前のご質問、配送状況、返品・アフター対応の返信テンプレート。',
      'svc6.t': '業務文書化と自動化設定', 'svc6.d': '業務フロー整理、チェックリスト、SOP文書、定型業務向けAIワークフロー設定。',
      'proc.h2': '案件の進め方', 'proc.p': '3つのステップ。すべて書面で確認し、納品物と時期を明確にします。',
      'proc1.t': '1 · 範囲と見積もり', 'proc1.d': '目的・チャネル・時期を確認し、納品物・価格・納期を書面で確定します。',
      'proc2.t': '2 · 制作', 'proc2.d': '合意した期限内に成果物を制作し、ドラフトを共有します。',
      'proc3.t': '3 · 修正と納品', 'proc3.d': '含まれる修正を反映し、最終ファイルと簡単な実装ガイドをお渡しします。',
      'comp.h2': '業務範囲について',
      'comp.p': '取引を明確にするため、お受けする業務とお受けしない業務を以下に示します。',
      'comp.i1': '当社は企業向け・デジタルサービスのみを提供し、役務費として請求します。',
      'comp.i2': '銀行業務、資金移動、両替、送金、投資、決済処理は提供しません。',
      'comp.i3': '規制対象の金融商品は販売せず、お客様資金の保管も行いません。',
      'comp.i4': 'お客様情報は合意した作業の遂行にのみ使用します。',
      'det.h2': '会社情報', 'det.p': 'お客様、取引先、審査担当者向けの事業情報です。',
      'det.legal': '法人名', 'det.entity': '形態', 'det.addr': '登記住所',
      'det.cat': '事業内容', 'det.site': 'ウェブサイト', 'det.email': 'メール',
      'det.phone.us': '電話（米国）', 'det.phone.hk': '電話（香港）',
      'det.more': '会社概要を詳しく見る →',
      'faq.h2': 'よくあるご質問', 'faq.p': 'お客様と審査担当者から多い質問をまとめました。',
      'faq.q1': '何を納品しますか？', 'faq.a1': '文書化されたデジタル成果物です：リサーチ文書、商品・マーケティングコピー、Webページ内容、対応テンプレート、業務文書。',
      'faq.q2': '価格はどう決まりますか？', 'faq.a2': '案件ごとに範囲・量・納期に基づいて見積もり、着手前に書面で確定します。',
      'faq.q3': '依頼の始め方は？', 'faq.a3': '会社名、サイト、必要なサービス、希望時期をメールでお知らせください。1営業日以内に返信します。',
      'faq.q4': '資金や決済を扱いますか？', 'faq.a4': 'いいえ。役務の請求書のみ発行し、お客様資金の保管・送金は行いません。',
      'ct.h2': 'お問い合わせ', 'ct.p': 'サービス相談、見積もり、審査に関するご依頼は下記メールへ。1営業日以内に返信します。',
      'ct.cardT': 'メールにご記入いただきたい内容', 'ct.cardP': '以下をご記載いただくと正確に見積もりできます。',
      'ct.i1': '会社名とウェブサイト', 'ct.i2': 'ご希望のサービス', 'ct.i3': '対象市場・販売チャネル', 'ct.i4': '希望スケジュール',
      'ct.cta': 'メールを送る',
      'ft.tag': 'EC運営サポートとデジタルサービス。', 'ft.rights': '© 2026 BunnyEra LLC. All rights reserved.',
      'ft.phone': '電話（米国）',
      'c.title': '会社概要 | BunnyEra LLC',
      'c.h1': '会社概要',
      'c.lead': 'BunnyEra LLC は米国の有限責任会社で、オンラインセラー向けにEC運営サポートとデジタルサービスを提供しています。',
      'c.who.h2': '私たちについて',
      'c.who.p1': 'BunnyEra LLC は米国ワイオミング州に登記しています。社内に専任チームを持たずに運営支援を必要とするオンラインセラー、小規模ブランド、ECチームを支援します。',
      'c.who.p2': '仕事は実務的かつ文書ベースです：リサーチノート、商品・マーケティングコピー、Webページ内容、サポートテンプレート、業務文書。案件ごとに見積もり、リモートで納品します。',
      'c.do.h2': 'サービス範囲', 'c.do.p': '以下が通常お受けする業務です。それ以外は別途書面で合意します。',
      'c.do.i1': 'ECストア運営支援：商品データ、出品構造、カテゴリ・タイトル最適化',
      'c.do.i2': '商品・競合リサーチ、価格確認、機会点の文書化',
      'c.do.i3': '商品説明、広告・メールコピー、SNS・ショート動画コンテンツ',
      'c.do.i4': '企業サイト・ストアページの内容、FAQ・ポリシーページ作成',
      'c.do.i5': 'サポートテンプレート、SOP・業務文書、AIワークフロー設定',
      'c.op.h2': '運営体制', 'c.op.p': '小規模で、記録が残り、すべて書面で進めます。',
      'c.op.i1': '案件ごとの見積もり。着手前に納品物と日程を確認します。',
      'c.op.i2': 'メールと共有ドキュメントでリモート納品。物理商品の配送は行いません。',
      'c.op.i3': '役務費として請求。お客様資金の保管・送金は行いません。',
      'c.det.h2': '登記情報', 'c.det.p': 'お客様、取引先、プラットフォーム審査チームが確認できる情報です。',
      'c.comp.h2': 'コンプライアンス声明',
      'c.comp.p1': 'BunnyEra LLC はEC運営サポートとデジタルコンテンツサービスを提供し、収益は役務費によるものです。',
      'c.comp.p2': '銀行、決済処理、両替、送金、投資業務は行わず、規制対象の金融商品の販売やお客様資金の保有も行いません。',
      'c.comp.p3': '審査用の追加書類が必要な場合は、下記メールまでご連絡ください。',
      'c.ct.h2': 'お問い合わせ', 'c.ct.p': 'サービス相談、見積もり、審査に関するご依頼はメールでご連絡ください。1営業日以内に返信します。',
      'c.ct.cta': 'メールを送る'
    },

    'es': {
      'page.title': 'BunnyEra LLC | Operaciones de ecommerce y servicios digitales',
      'nav.home': 'Inicio', 'nav.services': 'Servicios', 'nav.process': 'Proceso', 'nav.company': 'Empresa', 'nav.contact': 'Contacto', 'nav.cta': 'Contacto', 'nav.faq': 'Preguntas',
      'hero.eyebrow': 'BunnyEra LLC · Wyoming, Estados Unidos · Servicios digitales',
      'hero.h1': 'Soporte operativo de ecommerce para marcas online y vendedores transfronterizos.',
      'hero.lead': 'BunnyEra LLC es una empresa registrada en Estados Unidos que ofrece investigación de producto, producción de contenidos y fichas, soporte de páginas de tienda y documentación de procesos para vendedores online. El trabajo se entrega en formato digital con alcance y presupuesto definidos.',
      'hero.cta1': 'Ver servicios', 'hero.cta2': 'Perfil de la empresa',
      'fact1.t': 'Entidad registrada', 'fact1.d': 'BunnyEra LLC, Wyoming, EE. UU.',
      'fact2.t': 'Modelo de entrega', 'fact2.d': 'Entregables digitales en remoto',
      'fact3.t': 'Tiempo de respuesta', 'fact3.d': 'En 1 día hábil',
      'panel.title': 'Flujo de trabajo habitual', 'panel.status': 'DISPONIBLE',
      'step1.t': '01 Alcance y brief', 'step1.d': 'Objetivos, canales, plataformas y plazos', 'step1.tag': 'Alcance',
      'step2.t': '02 Producción', 'step2.d': 'Investigación, textos, contenido de páginas y plantillas', 'step2.tag': 'Producción',
      'step3.t': '03 Revisión', 'step3.d': 'Revisiones estructuradas dentro del alcance acordado', 'step3.tag': 'Revisión',
      'step4.t': '04 Entrega', 'step4.d': 'Archivos finales y notas de implementación', 'step4.tag': 'Entrega',
      'svc.h2': 'Servicios',
      'svc.p': 'Líneas de servicio para vendedores online, pequeñas marcas y equipos de ecommerce. Cada proyecto se define por escrito antes de comenzar.',
      'svc1.t': 'Soporte de operaciones de ecommerce', 'svc1.d': 'Preparación de datos de producto, estructura de catálogo, organización de categorías, optimización de títulos y atributos, mantenimiento de contenido de tienda.',
      'svc2.t': 'Investigación de producto y análisis de mercado', 'svc2.d': 'Revisión de competencia y precios, selección de categorías, notas de palabras clave y demanda, informes escritos de oportunidades.',
      'svc3.t': 'Contenido de producto y marketing', 'svc3.d': 'Descripciones de producto, textos publicitarios, correos, publicaciones sociales, guiones de video corto y briefs de campaña.',
      'svc4.t': 'Soporte de sitio web y tienda', 'svc4.d': 'Textos de sitio corporativo, páginas de aterrizaje y producto, FAQ, contacto y políticas, además de ajustes básicos de página.',
      'svc5.t': 'Plantillas de atención al cliente', 'svc5.d': 'Plantillas de respuesta para consultas previas, estado de envíos, devoluciones y seguimiento posventa.',
      'svc6.t': 'Documentación de procesos y automatización', 'svc6.d': 'Mapeo de procesos, listas de verificación, documentos SOP y configuración de flujos asistidos por IA para tareas repetitivas.',
      'proc.h2': 'Cómo se ejecuta un proyecto', 'proc.p': 'Tres etapas, confirmadas por escrito para que ambas partes sepan qué se entrega y cuándo.',
      'proc1.t': '1 · Alcance y presupuesto', 'proc1.d': 'Revisamos objetivo, canales y plazos, y confirmamos por escrito entregables, precio y fecha.',
      'proc2.t': '2 · Producción', 'proc2.d': 'Preparamos los materiales acordados y compartimos borradores dentro del plazo.',
      'proc3.t': '3 · Revisiones y entrega', 'proc3.d': 'Aplicamos las revisiones incluidas, entregamos los archivos finales y una breve guía de implementación.',
      'comp.h2': 'Qué hacemos y qué no hacemos',
      'comp.p': 'Para que la relación sea clara, este es el alcance de nuestros servicios.',
      'comp.i1': 'Solo prestamos servicios empresariales y digitales, facturados como honorarios de servicio.',
      'comp.i2': 'No ofrecemos servicios bancarios, de transmisión de dinero, cambio de divisas, remesas, inversión ni procesamiento de pagos.',
      'comp.i3': 'No vendemos productos financieros regulados ni custodiamos fondos de clientes.',
      'comp.i4': 'Los datos del cliente se usan únicamente para ejecutar el trabajo acordado.',
      'det.h2': 'Datos de la empresa', 'det.p': 'Información comercial para clientes, socios y equipos de verificación.',
      'det.legal': 'Nombre legal', 'det.entity': 'Tipo de entidad', 'det.addr': 'Domicilio registrado',
      'det.cat': 'Actividad', 'det.site': 'Sitio web', 'det.email': 'Correo',
      'det.phone.us': 'Teléfono (Estados Unidos)', 'det.phone.hk': 'Teléfono (Hong Kong)',
      'det.more': 'Ver el perfil completo de la empresa →',
      'faq.h2': 'Preguntas frecuentes', 'faq.p': 'Las consultas más habituales de clientes y equipos de verificación.',
      'faq.q1': '¿Qué entregan?', 'faq.a1': 'Entregables digitales por escrito: informes de investigación, textos de producto y marketing, contenido de páginas web, plantillas de atención y documentos de procesos.',
      'faq.q2': '¿Cómo se fija el precio?', 'faq.a2': 'Cada proyecto se cotiza según alcance, volumen y plazo. El presupuesto se confirma por escrito antes de empezar.',
      'faq.q3': '¿Cómo empezamos?', 'faq.a3': 'Escríbenos con tu empresa, sitio web, servicio necesario y plazos. Respondemos en un día hábil.',
      'faq.q4': '¿Gestionan pagos o fondos?', 'faq.a4': 'No. Solo emitimos facturas por servicios y nunca custodiamos ni transferimos fondos de clientes.',
      'ct.h2': 'Contacto', 'ct.p': 'Para consultas de servicio, presupuestos o verificaciones, escríbenos y responderemos en un día hábil.',
      'ct.cardT': 'Qué incluir en el mensaje', 'ct.cardP': 'Estos datos nos permiten cotizar con precisión.',
      'ct.i1': 'Nombre de la empresa y sitio web', 'ct.i2': 'Servicio que necesita', 'ct.i3': 'Mercado objetivo o canales de venta', 'ct.i4': 'Plazo previsto',
      'ct.cta': 'Escribir por correo',
      'ft.tag': 'Operaciones de ecommerce y servicios digitales.', 'ft.rights': '© 2026 BunnyEra LLC. Todos los derechos reservados.',
      'ft.phone': 'Tel. (EE. UU.)',
      'c.title': 'Perfil de la empresa | BunnyEra LLC',
      'c.h1': 'Perfil de la empresa',
      'c.lead': 'BunnyEra LLC es una sociedad de responsabilidad limitada de Estados Unidos que presta soporte operativo de ecommerce y servicios digitales a vendedores online.',
      'c.who.h2': 'Quiénes somos',
      'c.who.p1': 'BunnyEra LLC está registrada en Wyoming, Estados Unidos. Trabajamos con vendedores online, pequeñas marcas y equipos de ecommerce que necesitan capacidad operativa sin crear un departamento interno completo.',
      'c.who.p2': 'Nuestro trabajo es práctico y basado en documentos: notas de investigación, textos de producto y marketing, contenido de páginas web, plantillas de atención y documentación de procesos. Cotizamos por proyecto y entregamos en remoto.',
      'c.do.h2': 'Alcance de servicios', 'c.do.p': 'Estas son las líneas de trabajo habituales. Cualquier otro servicio se acuerda por escrito.',
      'c.do.i1': 'Operaciones de tienda: datos de producto, estructura de catálogo, optimización de categorías y títulos',
      'c.do.i2': 'Investigación de producto y competencia, verificación de precios, informes de oportunidades',
      'c.do.i3': 'Descripciones, textos publicitarios y de correo, contenido social y de video corto',
      'c.do.i4': 'Contenido de sitios corporativos y tiendas, redacción de FAQ y páginas de políticas',
      'c.do.i5': 'Plantillas de atención, SOP y documentación de procesos, configuración de flujos con IA',
      'c.op.h2': 'Cómo operamos', 'c.op.p': 'Colaboraciones pequeñas, documentadas y totalmente por escrito.',
      'c.op.i1': 'Presupuesto por proyecto, con entregables y fechas confirmados antes de comenzar.',
      'c.op.i2': 'Entrega remota por correo y documentos compartidos; no se envían productos físicos.',
      'c.op.i3': 'Facturamos honorarios de servicio. No custodiamos ni transferimos fondos de clientes.',
      'c.det.h2': 'Datos registrales', 'c.det.p': 'Información verificable por clientes, socios y equipos de revisión de plataformas.',
      'c.comp.h2': 'Declaración de cumplimiento',
      'c.comp.p1': 'BunnyEra LLC presta soporte operativo de ecommerce y servicios de contenido digital; sus ingresos provienen de honorarios de servicio.',
      'c.comp.p2': 'No realizamos actividades bancarias, de procesamiento de pagos, cambio de divisas, remesas ni inversión; no vendemos productos financieros regulados ni mantenemos fondos de clientes.',
      'c.comp.p3': 'Si necesita documentación adicional para una verificación, escríbanos al correo indicado abajo.',
      'c.ct.h2': 'Contacto', 'c.ct.p': 'Para consultas comerciales, presupuestos o verificaciones, escriba un correo; respondemos en un día hábil.',
      'c.ct.cta': 'Escribir por correo'
    },

    'de': {
      'page.title': 'BunnyEra LLC | E-Commerce-Betrieb und digitale Dienstleistungen',
      'nav.home': 'Start', 'nav.services': 'Leistungen', 'nav.process': 'Ablauf', 'nav.company': 'Unternehmen', 'nav.contact': 'Kontakt', 'nav.cta': 'Kontakt', 'nav.faq': 'FAQ',
      'hero.eyebrow': 'BunnyEra LLC · Wyoming, USA · Digitale Dienstleistungen',
      'hero.h1': 'Operative E-Commerce-Unterstützung für Onlinemarken und grenzüberschreitende Händler.',
      'hero.lead': 'BunnyEra LLC ist ein in den USA registriertes Unternehmen und unterstützt Onlinehändler bei Produktrecherche, Erstellung von Artikeldaten und Inhalten, Shopseiten sowie Prozessdokumentation. Die Arbeiten werden digital und auf Basis eines definierten Leistungsumfangs und Angebots geliefert.',
      'hero.cta1': 'Leistungen ansehen', 'hero.cta2': 'Unternehmensprofil',
      'fact1.t': 'Registrierte Gesellschaft', 'fact1.d': 'BunnyEra LLC, Wyoming, USA',
      'fact2.t': 'Liefermodell', 'fact2.d': 'Digitale Ergebnisse, remote geliefert',
      'fact3.t': 'Antwortzeit', 'fact3.d': 'Innerhalb eines Werktags',
      'panel.title': 'Typischer Projektablauf', 'panel.status': 'VERFÜGBAR',
      'step1.t': '01 Umfang und Briefing', 'step1.d': 'Ziele, Kanäle, Plattformen und Zeitplan', 'step1.tag': 'Umfang',
      'step2.t': '02 Umsetzung', 'step2.d': 'Recherche, Texte, Seiteninhalte und Vorlagen', 'step2.tag': 'Umsetzung',
      'step3.t': '03 Prüfung', 'step3.d': 'Strukturierte Korrekturen im vereinbarten Umfang', 'step3.tag': 'Korrektur',
      'step4.t': '04 Übergabe', 'step4.d': 'Finale Dateien und Umsetzungshinweise', 'step4.tag': 'Übergabe',
      'svc.h2': 'Leistungen',
      'svc.p': 'Leistungsbereiche für Onlinehändler, kleine Marken und E-Commerce-Teams. Jedes Projekt wird vor Beginn schriftlich abgegrenzt.',
      'svc1.t': 'E-Commerce-Betriebsunterstützung', 'svc1.d': 'Produktdatenaufbereitung, Katalogstruktur, Kategorienpflege, Optimierung von Titeln und Attributen, Pflege der Shopinhalte.',
      'svc2.t': 'Produktrecherche und Marktanalyse', 'svc2.d': 'Wettbewerbs- und Preisprüfung, Kategorieauswahl, Keyword- und Bedarfsnotizen, schriftliche Chancenanalysen.',
      'svc3.t': 'Produkt- und Marketingtexte', 'svc3.d': 'Produktbeschreibungen, Anzeigentexte, E-Mail-Texte, Social-Media-Beiträge, Kurzvideo-Skripte und Kampagnenbriefings.',
      'svc4.t': 'Website- und Shopseiten', 'svc4.d': 'Texte für Unternehmenswebsite, Landing- und Produktseiten, FAQ, Kontakt- und Richtlinienseiten sowie grundlegende Seitenkorrekturen.',
      'svc5.t': 'Vorlagen für den Kundensupport', 'svc5.d': 'Antwortvorlagen für Vorverkaufsfragen, Sendungsstatus, Rücksendungen und Nachbetreuung.',
      'svc6.t': 'Prozessdokumentation und Automatisierung', 'svc6.d': 'Prozessaufnahme, Checklisten, SOP-Dokumente und KI-gestützte Workflow-Konfiguration für wiederkehrende Aufgaben.',
      'proc.h2': 'So läuft ein Projekt', 'proc.p': 'Drei Schritte, schriftlich bestätigt, damit beide Seiten wissen, was wann geliefert wird.',
      'proc1.t': '1 · Umfang und Angebot', 'proc1.d': 'Wir prüfen Ziel, Kanäle und Zeitplan und bestätigen Leistungen, Preis und Termin schriftlich.',
      'proc2.t': '2 · Umsetzung', 'proc2.d': 'Wir erstellen die vereinbarten Materialien und stellen Entwürfe innerhalb des Zeitrahmens bereit.',
      'proc3.t': '3 · Korrekturen und Übergabe', 'proc3.d': 'Inklusive Korrekturen werden umgesetzt, finale Dateien übergeben und kurz erläutert.',
      'comp.h2': 'Was wir anbieten und was nicht',
      'comp.p': 'Für klare Verhältnisse hier der Umfang unserer Tätigkeit.',
      'comp.i1': 'Wir erbringen ausschließlich Unternehmens- und Dienstleistungen, abgerechnet als Honorar.',
      'comp.i2': 'Wir bieten keine Bank-, Geldtransfer-, Währungsumtausch-, Überweisungs-, Anlage- oder Zahlungsabwicklungsdienste an.',
      'comp.i3': 'Wir verkaufen keine regulierten Finanzprodukte und halten keine Kundengelder.',
      'comp.i4': 'Kundendaten verwenden wir ausschließlich zur Erbringung der vereinbarten Leistung.',
      'det.h2': 'Unternehmensangaben', 'det.p': 'Geschäftsinformationen für Kunden, Partner und Prüfstellen.',
      'det.legal': 'Rechtlicher Name', 'det.entity': 'Rechtsform', 'det.addr': 'Registrierte Anschrift',
      'det.cat': 'Tätigkeitsbereich', 'det.site': 'Website', 'det.email': 'E-Mail',
      'det.phone.us': 'Telefon (USA)', 'det.phone.hk': 'Telefon (Hongkong)',
      'det.more': 'Vollständiges Unternehmensprofil ansehen →',
      'faq.h2': 'Häufige Fragen', 'faq.p': 'Die häufigsten Fragen von Kunden und Prüfstellen.',
      'faq.q1': 'Was wird geliefert?', 'faq.a1': 'Schriftliche digitale Ergebnisse: Recherchedokumente, Produkt- und Marketingtexte, Website-Inhalte, Support-Vorlagen und Prozessdokumente.',
      'faq.q2': 'Wie wird der Preis festgelegt?', 'faq.a2': 'Jedes Projekt wird nach Umfang, Menge und Zeitrahmen individuell kalkuliert und vor Beginn schriftlich bestätigt.',
      'faq.q3': 'Wie starte ich?', 'faq.a3': 'Schreiben Sie uns mit Unternehmen, Website, gewünschter Leistung und Zeitplan. Wir antworten innerhalb eines Werktags.',
      'faq.q4': 'Verwalten Sie Zahlungen oder Gelder?', 'faq.a4': 'Nein. Wir stellen ausschließlich Honorarrechnungen und halten oder transferieren keine Kundengelder.',
      'ct.h2': 'Kontakt', 'ct.p': 'Für Anfragen, Angebote oder Prüfungen schreiben Sie uns; wir antworten innerhalb eines Werktags.',
      'ct.cardT': 'Diese Angaben helfen uns', 'ct.cardP': 'Mit folgenden Informationen können wir präzise kalkulieren.',
      'ct.i1': 'Firmenname und Website', 'ct.i2': 'Gewünschte Leistung', 'ct.i3': 'Zielmarkt oder Vertriebskanäle', 'ct.i4': 'Geplanter Zeitrahmen',
      'ct.cta': 'E-Mail schreiben',
      'ft.tag': 'E-Commerce-Betrieb und digitale Dienstleistungen.', 'ft.rights': '© 2026 BunnyEra LLC. Alle Rechte vorbehalten.',
      'ft.phone': 'Tel. (USA)',
      'c.title': 'Unternehmensprofil | BunnyEra LLC',
      'c.h1': 'Unternehmensprofil',
      'c.lead': 'BunnyEra LLC ist eine US-amerikanische Gesellschaft mit beschränkter Haftung, die Onlinehändler bei E-Commerce-Betrieb und digitalen Dienstleistungen unterstützt.',
      'c.who.h2': 'Wer wir sind',
      'c.who.p1': 'BunnyEra LLC ist in Wyoming, USA, registriert. Wir arbeiten mit Onlinehändlern, kleinen Marken und E-Commerce-Teams, die operative Kapazität benötigen, ohne eine vollständige interne Abteilung aufzubauen.',
      'c.who.p2': 'Unsere Arbeit ist praxisnah und dokumentbasiert: Recherchenotizen, Produkt- und Marketingtexte, Website-Inhalte, Support-Vorlagen und Prozessdokumentation. Abrechnung pro Projekt, Lieferung remote.',
      'c.do.h2': 'Leistungsumfang', 'c.do.p': 'Dies sind unsere üblichen Leistungen. Alles darüber hinaus wird gesondert schriftlich vereinbart.',
      'c.do.i1': 'Shop-Betrieb: Produktdaten, Katalogstruktur, Optimierung von Kategorien und Titeln',
      'c.do.i2': 'Produkt- und Wettbewerbsrecherche, Preisprüfung, schriftliche Chancenanalysen',
      'c.do.i3': 'Produktbeschreibungen, Anzeigen- und E-Mail-Texte, Social- und Kurzvideo-Inhalte',
      'c.do.i4': 'Inhalte für Unternehmenswebsites und Shops, FAQ- und Richtlinientexte',
      'c.do.i5': 'Support-Vorlagen, SOP- und Prozessdokumente, KI-gestützte Workflow-Konfiguration',
      'c.op.h2': 'So arbeiten wir', 'c.op.p': 'Kleine, dokumentierte und vollständig schriftliche Zusammenarbeit.',
      'c.op.i1': 'Angebot pro Projekt, Leistungen und Termine vor Beginn bestätigt.',
      'c.op.i2': 'Remote-Lieferung per E-Mail und geteilten Dokumenten; keine physischen Waren.',
      'c.op.i3': 'Abrechnung als Honorar. Wir halten oder transferieren keine Kundengelder.',
      'c.det.h2': 'Registerangaben', 'c.det.p': 'Angaben, die Kunden, Partner und Prüfstellen nachvollziehen können.',
      'c.comp.h2': 'Compliance-Erklärung',
      'c.comp.p1': 'BunnyEra LLC erbringt E-Commerce-Betriebsunterstützung und digitale Inhaltsleistungen; die Erlöse stammen aus Dienstleistungshonoraren.',
      'c.comp.p2': 'Wir betreiben keine Bank-, Zahlungsabwicklungs-, Wechsel-, Überweisungs- oder Anlagetätigkeiten, verkaufen keine regulierten Finanzprodukte und halten keine Kundengelder.',
      'c.comp.p3': 'Benötigen Sie zusätzliche Unterlagen für eine Prüfung, kontaktieren Sie uns über die unten genannte E-Mail.',
      'c.ct.h2': 'Kontakt', 'c.ct.p': 'Für geschäftliche Anfragen, Angebote oder Prüfungen schreiben Sie uns; wir antworten innerhalb eines Werktags.',
      'c.ct.cta': 'E-Mail schreiben'
    }
  };

  var LANGS = ['en', 'zh-CN', 'zh-TW', 'ja', 'es', 'de'];
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var defaults = nodes.map(function (n) { return n.textContent; });
  var titleEl = document.querySelector('title');
  var defaultTitle = titleEl ? titleEl.textContent : document.title;

  function mail() {
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-mail-user]'));
    els.forEach(function (el) {
      var user = el.getAttribute('data-mail-user');
      var domain = el.getAttribute('data-mail-domain');
      var addr = user + '@' + domain;
      el.setAttribute('href', 'mailto:' + addr);
      if (!el.getAttribute('data-mail-static')) {
        el.textContent = addr;
      }
    });
  }

  function apply(lang) {
    if (LANGS.indexOf(lang) < 0) lang = 'en';
    var table = DICT[lang] || {};
    nodes.forEach(function (n, i) {
      var key = n.getAttribute('data-i18n');
      var value = table[key];
      n.textContent = (value === undefined || value === null) ? defaults[i] : value;
    });
    if (titleEl && table['page.title'] && document.body.getAttribute('data-page') === 'home') {
      titleEl.textContent = table['page.title'];
    } else if (titleEl && table['c.title'] && document.body.getAttribute('data-page') === 'company') {
      titleEl.textContent = table['c.title'];
    } else if (titleEl && lang === 'en') {
      titleEl.textContent = defaultTitle;
    }
    document.documentElement.setAttribute('lang', lang);
    var sel = document.getElementById('langSelect');
    if (sel && sel.value !== lang) sel.value = lang;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }

  function initial() {
    var qs = new URLSearchParams(window.location.search).get('lang');
    if (qs && LANGS.indexOf(qs) > -1) return qs;
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (saved && LANGS.indexOf(saved) > -1) return saved;
    } catch (e) {}
    var nav = (navigator.language || 'en').toLowerCase();
    if (nav.indexOf('zh-tw') === 0 || nav.indexOf('zh-hk') === 0 || nav.indexOf('zh-hant') === 0) return 'zh-TW';
    if (nav.indexOf('zh') === 0) return 'zh-CN';
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('es') === 0) return 'es';
    if (nav.indexOf('de') === 0) return 'de';
    return 'en';
  }

  document.addEventListener('DOMContentLoaded', function () {
    mail();
    var start = initial();
    apply(start);
    var sel = document.getElementById('langSelect');
    if (sel) {
      sel.value = start;
      sel.addEventListener('change', function () { apply(sel.value); });
    }
  });
})();
