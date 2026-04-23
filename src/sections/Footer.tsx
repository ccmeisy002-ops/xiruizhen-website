export default function Footer() {
  const links = {
    '产品': ['肿瘤营养系列', '糖尿病系列', '术后恢复系列', '肾病专用系列'],
    '服务': ['营养顾问咨询', '微信服务群', '企业微信专员', '公众号订阅'],
    '关于': ['品牌故事', '科研团队', '合作医院', '营养科学'],
    '法规': ['注册证书', '产品标准', '使用说明', '隐私政策'],
  }

  return (
    <footer className="bg-teal-900 text-teal-100">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center shadow-md">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 4.5c4.14 0 7.5 3.36 7.5 7.5S16.14 19.5 12 19.5 4.5 16.14 4.5 12 7.86 4.5 12 4.5zm.5 2.5v3.5l3 1.8-.75 1.25L11 13V9h1.5z" fill="white"/>
                </svg>
              </div>
              <div>
                <div className="text-white font-bold text-lg">希瑞臻</div>
                <div className="text-cyan-400/60 text-xs tracking-widest">SIRIZHEN</div>
              </div>
            </div>
            <p className="text-teal-300/60 text-sm leading-relaxed mb-4">
              专注特殊医学用途配方食品研发与营养支持服务，以科学守护每一位患者的健康
            </p>
            <div className="flex gap-3">
              {['微信', '微博', '抖音'].map(s => (
                <button key={s} className="w-9 h-9 rounded-xl bg-teal-800 hover:bg-teal-700 flex items-center justify-center text-teal-300 text-xs cursor-pointer transition-colors">
                  {s[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-white font-semibold mb-4">{group}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-teal-300/60 text-sm hover:text-cyan-400 transition-colors cursor-pointer">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-teal-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-teal-400/50 text-xs text-center sm:text-left">
            © 2025 希瑞臻营养科技有限公司 · 国家特殊医学用途配方食品注册证书持有人
          </p>
          <p className="text-teal-400/40 text-xs">
            特医食品仅在医生或临床营养师指导下使用，不可替代药物治疗
          </p>
        </div>
      </div>
    </footer>
  )
}
