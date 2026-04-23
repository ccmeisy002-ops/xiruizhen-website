const channels = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178A1.17 1.17 0 014.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178 1.17 1.17 0 01-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 01.598.082l1.584.926a.272.272 0 00.14.045c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.49.49 0 01.177-.554C22.882 18.52 24 16.98 24 15.247c0-3.39-3.156-6.33-7.062-6.39z"/>
      </svg>
    ),
    title: '微信社群服务',
    desc: '加入希瑞臻患者营养服务群，每日推送科学营养资讯，专业营养师实时答疑，同伴互助温暖同行',
    cta: '扫码入群',
    color: 'from-green-500 to-teal-500',
    light: 'bg-green-50',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
    title: '企业微信专员',
    desc: '一对一专属营养顾问服务，根据您的疾病类型和个人状况，制定个性化营养方案并全程跟踪随访',
    cta: '添加顾问',
    color: 'from-cyan-500 to-blue-500',
    light: 'bg-cyan-50',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
    title: '公众号订阅',
    desc: '关注「希瑞臻营养」公众号，获取最新产品资讯、营养科普文章与专家健康讲堂直播通知',
    cta: '立即关注',
    color: 'from-teal-500 to-cyan-500',
    light: 'bg-teal-50',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-teal-50/50 to-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-blob absolute -top-20 right-0 w-96 h-96 bg-gradient-to-br from-cyan-100/40 to-teal-100/30 animate-float" style={{ filter: 'blur(60px)' }}/>
        <div className="floating-blob absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-teal-100/30 to-green-100/20 animate-float-delay" style={{ filter: 'blur(50px)' }}/>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-50 text-teal-600 text-sm font-medium border border-teal-100 mb-4">
            私域服务
          </span>
          <h2 className="text-4xl font-bold text-teal-900 mb-4">
            全程陪伴
            <span className="text-gradient"> 精准服务</span>
          </h2>
          <p className="text-teal-600/70 text-lg max-w-2xl mx-auto">
            购买只是第一步，希瑞臻致力于通过私域健康管理体系，
            为每位患者提供从购前咨询到服用中跟踪的全周期专业营养支持
          </p>
        </div>

        {/* Channels */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {channels.map((c, i) => (
            <div key={i} className="card-hover bg-white rounded-3xl shadow-sm border border-teal-50 p-8 text-center cursor-pointer">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white mx-auto mb-5 shadow-lg`}>
                {c.icon}
              </div>
              <h3 className="text-teal-900 font-bold text-lg mb-3">{c.title}</h3>
              <p className="text-teal-600/70 text-sm leading-relaxed mb-6">{c.desc}</p>
              <button className={`w-full py-3 rounded-xl bg-gradient-to-r ${c.color} text-white font-semibold hover:opacity-90 hover:shadow-md transition-all duration-200 cursor-pointer`}>
                {c.cta}
              </button>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="relative bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-600 rounded-3xl p-10 lg:p-14 overflow-hidden text-center">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10"/>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-white/5"/>
            <div className="absolute top-1/2 left-1/2 w-80 h-80 rounded-full bg-white/5 -translate-x-1/2 -translate-y-1/2"/>
          </div>
          <div className="relative">
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              专业营养师 · 免费一对一咨询
            </h3>
            <p className="text-white/75 text-lg mb-8 max-w-xl mx-auto">
              告诉我们您的疾病类型和营养需求，我们将为您匹配最适合的产品方案，并提供专业用量建议
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:400-xxx-xxxx"
                className="px-8 py-3.5 rounded-2xl bg-white text-teal-700 font-bold hover:bg-teal-50 transition-colors cursor-pointer flex items-center gap-2 shadow-lg"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.87 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.81 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 8.6a16 16 0 006.29 6.29l.97-.97a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                400-888-XXXX
              </a>
              <a
                href="#"
                className="px-8 py-3.5 rounded-2xl glass bg-white/10 text-white font-bold hover:bg-white/20 transition-colors cursor-pointer border border-white/30 flex items-center gap-2"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                </svg>
                在线咨询
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
