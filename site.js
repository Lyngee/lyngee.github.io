(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');
  const languageButton = document.getElementById('language-toggle');
  const translatedNodes = [...document.querySelectorAll('[data-i18n]')];
  const attributes = [['data-i18n-aria', 'aria-label'], ['data-i18n-alt', 'alt']];
  const english = new Map(translatedNodes.map(node => [node, node.innerHTML]));
  const attributeNodes = attributes.flatMap(([key, attribute]) =>
    [...document.querySelectorAll(`[${key}]`)].map(node => ({ node, key: node.getAttribute(key), attribute, english: node.getAttribute(attribute) }))
  );
  const meta = {
    en: { title: document.title, description: document.querySelector('meta[name="description"]').content,
      ogTitle: document.querySelector('meta[property="og:title"]').content,
      ogDescription: document.querySelector('meta[property="og:description"]').content },
    'zh-CN': { title: '赖灵知 · 人工智能、创新与可持续发展',
      description: '赖灵知，香港理工大学建设管理及智能学系博士研究生，研究企业AI采用、人机交互、公司治理与绿色创新。',
      ogTitle: '赖灵知 · 人工智能、创新与可持续发展',
      ogDescription: '香港理工大学博士研究生，研究企业AI采用、人机交互与绿色创新。' }
  };
  // These translations are author-controlled static content. Keep publication
  // titles, author names, formal journal names, and their links in the HTML.
  const zh = {
    "skip": "跳转到正文",
    "navAbout": "关于我",
    "navResearch": "研究",
    "navPublications": "论文",
    "navExperience": "经历",
    "navContact": "联系",
    "name": "赖灵知",
    "nameNote": "Lingzhi Lai · Lyngee",
    "role": "博士研究生",
    "affiliation": "建设管理及智能学系",
    "university": "香港理工大学",
    "location": "香港",
    "getInTouch": "联系我",
    "profileFocusLabel": "研究领域",
    "profileFocus": "人工智能、组织与可持续发展",
    "aboutEyebrow": "关于我",
    "introHeading": "理解组织与社会中的人工智能",
    "introOne": "我目前是<strong>香港理工大学</strong>建设管理及智能学系的博士研究生，研究人工智能与数字技术如何影响管理者决策、人机协作及绿色创新，尤其关注建筑与房地产领域。",
    "introTwo": "我将社会科学实证方法与产业实践中的问题相结合。攻读博士学位前，我曾在<strong>中国金茂</strong>从事房地产投资、融资与资产管理工作，并在<strong>赛力斯</strong>从事车内智能生态发展工作。",
    "researchHeading": "研究兴趣",
    "pubHeading": "期刊论文",
    "proposalHeading": "研究方案设计",
    "educationHeading": "教育背景",
    "experienceHeading": "行业经历",
    "conferenceHeading": "会议报告",
    "serviceHeading": "学术服务",
    "interestOne": "人工智能与数字技术在建筑及房地产领域的应用",
    "interestTwo": "人工智能与绿色经济",
    "interestThree": "人机交互",
    "interestFour": "人工智能赋能社会科学研究",
    "interestFive": "公司治理",
    "methodsHeading": "研究方法与工具",
    "methods": "因果推断；面板计量；机器学习；自然语言处理与大语言模型文本测量；模糊集定性比较分析（fsQCA）。",
    "software": "软件工具",
    "published": "已发表",
    "publishedOnline": "已在线发表",
    "onlineDate": "2026年11月23日",
    "underReview": "审稿中",
    "viewPaper": "查看论文",
    "journalRanking": "中科院一区 · TOP期刊（2025）",
    "corresponding": "<sup>*</sup> 通讯作者",
    "proposalOneTitle": "香港建筑业AI与绿色创新",
    "proposalOne": "撰写研究方案，围绕AI赋能绿色创新的管理障碍设计访谈与定性案例研究，提出结合检索增强生成与人工参与决策的Green-AI Agent方案。",
    "proposalTwoTitle": "香港老年人数字技能培训",
    "proposalTwo": "基于EPIS框架撰写研究方案，结合利益相关者访谈与NGO员工问卷，研究数字技能培训的实施障碍及促进因素。",
    "phdDate": "2024年9月 — 至今",
    "mastersDate": "2015年9月 — 2016年11月",
    "bachelorsDate": "2011年9月 — 2015年6月",
    "polyu": "香港理工大学",
    "hku": "香港大学",
    "hust": "华中科技大学",
    "doctoralStudies": "博士在读 · 建设管理及智能学系",
    "advisors": "导师：Hsi-Hsien Wei 教授<br>共同导师：Shu-Chien Hsu 教授",
    "masters": "电机电子工程硕士",
    "bachelors": "通信工程学士",
    "hustHonors": "GPA：3.46/4.0 · 排名前10%<br>国家奖学金 · 科技创新标兵",
    "seresDate": "2024年4月 — 2024年7月 · 重庆",
    "seres": "赛力斯",
    "seresPosition": "高级主任工程师",
    "seresDepartment": "智能生态发展部",
    "seresOne": "<strong>智能生态规划。</strong>负责问界M5车型及赛力斯海外项目的车内智能生态规划，将使用场景转化为产品需求。",
    "seresTwo": "<strong>市场研究与产品开发。</strong>对标竞品车型，评估产品功能与用户体验，梳理产品组合及功能需求。",
    "jinmaoDate": "2017年9月 — 2024年3月 · 重庆、北京、成都",
    "jinmao": "中国金茂",
    "jinmaoPosition": "投资经理",
    "jinmaoDepartment": "投资发展部",
    "jinmaoOne": "<strong>投资与融资。</strong>参与15个项目的投资评估与谈判，总投资规模约200亿元；为5个项目募集约20亿元资金，与10家资金方建立合作关系。",
    "jinmaoTwo": "<strong>资产管理。</strong>负责15个项目的投后协调、运营及退出工作；盘点商业、写字楼及酒店资产，制定处置方案。",
    "jinmaoThree": "<strong>数字化产品建设。</strong>协调城市地图网页端与移动端应用的需求研究，梳理使用场景并支持产品落地。",
    "conferenceDate": "2025年 · 澳大利亚阿德莱德",
    "conferenceName": "资源可持续性国际会议（icRS）",
    "conferenceTitle": "通过人机协作促进可持续创新行为：建筑设计中团队内部氛围的中介作用与任务复杂性的调节效应",
    "award": "优秀报告奖（Outstanding Presentation Award）",
    "reviewer": "期刊审稿",
    "reviewsThree": "3篇稿件",
    "reviewsOne": "1篇稿件",
    "contactEyebrow": "联系方式",
    "contactHeading": "欢迎联系",
    "contactIntro": "欢迎就研究合作与职业机会联系我：",
    "copyright": "© 2026 赖灵知",
    "backToTop": "返回顶部",
    "navAria": "主导航",
    "profileAria": "个人资料",
    "portraitAlt": "赖灵知"
};
  const readPreference = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const savePreference = (key, value) => { try { localStorage.setItem(key, value); } catch { /* Storage is optional. */ } };
  let language = readPreference('lingzhi-language') === 'zh-CN' ? 'zh-CN' : 'en';
  let theme = readPreference('lingzhi-theme') === 'dark' ? 'dark' : 'light';
  const updateThemeLabel = () => {
    if (!themeButton) return;
    const label = language === 'zh-CN'
      ? (theme === 'dark' ? '切换到浅色模式' : '切换到深色模式')
      : (theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    themeButton.setAttribute('aria-label', label);
    themeButton.setAttribute('title', label);
  };
  const applyTheme = () => {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#181518' : '#fcfbf9';
    updateThemeLabel();
  };
  const applyLanguage = () => {
    root.lang = language;
    translatedNodes.forEach(node => {
      node.innerHTML = language === 'zh-CN' ? (zh[node.dataset.i18n] ?? english.get(node)) : english.get(node);
    });
    attributeNodes.forEach(({node, key, attribute, english}) => node.setAttribute(attribute, language === 'zh-CN' ? (zh[key] ?? english) : english));
    const text = meta[language];
    document.title = text.title;
    document.querySelector('meta[name="description"]').content = text.description;
    document.querySelector('meta[property="og:title"]').content = text.ogTitle;
    document.querySelector('meta[property="og:description"]').content = text.ogDescription;
    if (languageButton) {
      const label = language === 'zh-CN' ? 'Switch to English' : '切换到中文';
      languageButton.textContent = language === 'zh-CN' ? 'EN' : '中文';
      languageButton.lang = language === 'zh-CN' ? 'en' : 'zh-CN';
      languageButton.setAttribute('aria-label', label);
      languageButton.setAttribute('title', label);
    }
    updateThemeLabel();
  };
  applyTheme();
  applyLanguage();
  if (themeButton) {
    themeButton.hidden = false;
    themeButton.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      savePreference('lingzhi-theme', theme);
    });
  }
  if (languageButton) {
    languageButton.hidden = false;
    languageButton.addEventListener('click', () => {
      language = language === 'zh-CN' ? 'en' : 'zh-CN';
      applyLanguage();
      savePreference('lingzhi-language', language);
    });
  }
})();
