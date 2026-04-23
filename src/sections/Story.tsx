const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
      </svg>
    ),
    title: '循证营养配方',
    desc: '基于最新国际临床营养学证据，每款产品均有系统性综述或RCT临床试验支撑，确保营养方案科学有效。',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
    title: '国家注册审批',
    desc: '所有产品通过国家市场监管总局特殊医学用途配方食品注册，符合 GB 29922 等强制性标准，安全可靠。',
    color: 'from-teal-500 to-green-500',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
      </svg>
    ),
    title: 'GMP 生产工艺',
    desc: '采用食品级 GMP 标准生产，原料溯源全程监控，关键营养素含量均经第三方权威机构检测认证。',
    color: 'from-sky-500 to-cyan-500',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
      </svg>
    ),
    title: '多学科专家团队',
    desc: '汇聚临床营养学、内分泌学、肿瘤学、外科学等多学科权威专家，持续推动产品研发与临床应用创新。',
    color: 'from-violet-500 to-cyan-500',
  },
]

const timeline = [
  { year: '2009', event: '希瑞臻营养科学研究院成立，启动特医食品核心技术研究' },
  { year: '2014', event: '首款肿瘤营养配方产品通过原国家食药监总局审批上市' },
  { year: '2018', event: '完成全系列6款产品注册，建立覆盖肿瘤·糖尿病·肾病·术后的产品矩阵' },
  { year: '2022', event: '与200+三甲医院营养科建立战略合作，患者受益人数突破50万' },
  { year: '2025', event: '启动私域健康管理体系，为患者提供全周期精准营养支持服务' },
]

export default function Story() {
  return (
    <section id="story" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-50 text-teal-600 text-sm font-medium border border-teal-100 mb-4">
            品牌故事
          </span>
          <h2 className="text-4xl font-bold text-teal-900 mb-4">
            为何选择
            <span className="text-gradient"> 希瑞臻</span>
          </h2>
          <p className="text-teal-600/70 text-lg max-w-2xl mx-auto">
            十五年深耕特医食品领域，以严谨的科学精神和人文关怀，守护每一位特殊医学状况患者的营养健康
          </p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((f, i) => (
            <div key={i} className="group card-hover rounded-2xl p-6 border border-teal-50 bg-gradient-to-br from-white to-teal-50/30 cursor-default">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                {f.icon}
              </div>
              <h3 className="text-teal-900 font-bold text-base mb-2">{f.title}</h3>
              <p className="text-teal-600/70 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-3xl p-8 lg:p-12">
          <h3 className="text-2xl font-bold text-teal-900 mb-8 text-center">发展历程</h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-300 to-teal-300 -translate-x-1/2 hidden sm:block"/>
            <div className="space-y-6">
              {timeline.map((item, i) => (
                <div key={i} className={`relative flex items-start gap-4 sm:gap-8 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                  {/* Year bubble */}
                  <div className="flex-shrink-0 sm:w-1/2 flex sm:justify-end">
                    <div className={`glass rounded-2xl px-4 py-2 shadow-sm ${i % 2 === 0 ? 'sm:mr-6' : 'sm:ml-6'}`}>
                      <span className="text-xl font-bold text-gradient">{item.year}</span>
                    </div>
                  </div>
                  {/* Dot */}
                  <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-teal-400 border-2 border-white shadow-md top-3"/>
                  {/* Content */}
                  <div className={`flex-1 sm:w-1/2 ${i % 2 === 0 ? 'sm:pl-6' : 'sm:pr-6'}`}>
                    <p className="text-teal-700 text-sm leading-relaxed bg-white/70 rounded-xl px-4 py-3 border border-teal-100">
                      {item.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
