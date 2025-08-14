import Link from 'next/link';

export default function Mentors() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-oxford-blue to-oxford-blue-light">
      {/* 导航栏 */}
      <nav className="bg-oxford-blue border-b border-oxford-blue-light">
        <div className="container">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-gold">留学咨询服务</h1>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-1">
                <Link href="/" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">首页</Link>
                <Link href="/projects" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">项目介绍</Link>
                <Link href="/mentors" className="text-gold hover:text-white px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">导师团队</Link>
                <Link href="/students" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">优秀学员</Link>
                <Link href="/services" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">服务详情</Link>
                <Link href="/pricing" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">价格说明</Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="container py-16">
        <div className="text-center py-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            导师团队介绍
          </h1>
          <p className="text-2xl text-gray-200 max-w-3xl mx-auto">
            认识我们的专业导师团队，拥有丰富的海外求学和申请指导经验
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* 导师1 */}
          <div className="card">
            <div className="p-8">
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0">
                  <div className="h-40 w-40 rounded-full bg-gradient-to-r from-oxford-blue to-oxford-blue-light flex items-center justify-center">
                    <span className="text-5xl font-bold text-gold">张</span>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <h3 className="text-3xl font-bold text-gray-900">张教授</h3>
                  <p className="text-oxford-blue font-semibold mt-2 text-xl">美国Top 10大学博士</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <span className="badge badge-secondary text-lg">美国本科申请</span>
                    <span className="badge badge-secondary text-lg">商科研究生</span>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <p className="text-gray-600 text-center text-lg leading-relaxed">
                  拥有10年留学咨询经验，成功帮助500+学生进入理想院校。专长于美国本科和研究生申请，尤其擅长商科和工程类专业申请。
                </p>
              </div>
              <div className="mt-8">
                <h4 className="text-xl font-bold text-gray-900 text-center">教育背景</h4>
                <ul className="mt-4 space-y-2">
                  <li className="text-gray-600 text-center text-lg">哈佛大学博士</li>
                  <li className="text-gray-600 text-center text-lg">北京大学硕士</li>
                  <li className="text-gray-600 text-center text-lg">清华大学学士</li>
                </ul>
              </div>
              <div className="mt-8">
                <h4 className="text-xl font-bold text-gray-900 text-center">擅长领域</h4>
                <ul className="mt-4 space-y-2">
                  <li className="text-gray-600 text-center text-lg">美国本科申请</li>
                  <li className="text-gray-600 text-center text-lg">商科研究生申请</li>
                  <li className="text-gray-600 text-center text-lg">文书写作指导</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 导师2 */}
          <div className="card">
            <div className="p-8">
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0">
                  <div className="h-40 w-40 rounded-full bg-gradient-to-r from-oxford-blue to-oxford-blue-light flex items-center justify-center">
                    <span className="text-5xl font-bold text-gold">李</span>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <h3 className="text-3xl font-bold text-gray-900">李博士</h3>
                  <p className="text-oxford-blue font-semibold mt-2 text-xl">英国G5大学博士</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <span className="badge badge-secondary text-lg">英国研究生</span>
                    <span className="badge badge-secondary text-lg">专业选择</span>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <p className="text-gray-600 text-center text-lg leading-relaxed">
                  专注于英国留学申请8年，对英国教育体系有深入了解。帮助300+学生成功获得录取，尤其擅长理工科和艺术类专业申请。
                </p>
              </div>
              <div className="mt-8">
                <h4 className="text-xl font-bold text-gray-900 text-center">教育背景</h4>
                <ul className="mt-4 space-y-2">
                  <li className="text-gray-600 text-center text-lg">剑桥大学博士</li>
                  <li className="text-gray-600 text-center text-lg">帝国理工硕士</li>
                  <li className="text-gray-600 text-center text-lg">复旦大学学士</li>
                </ul>
              </div>
              <div className="mt-8">
                <h4 className="text-xl font-bold text-gray-900 text-center">擅长领域</h4>
                <ul className="mt-4 space-y-2">
                  <li className="text-gray-600 text-center text-lg">英国研究生申请</li>
                  <li className="text-gray-600 text-center text-lg">专业选择指导</li>
                  <li className="text-gray-600 text-center text-lg">签证申请指导</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 导师3 */}
          <div className="card">
            <div className="p-8">
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0">
                  <div className="h-40 w-40 rounded-full bg-gradient-to-r from-oxford-blue to-oxford-blue-light flex items-center justify-center">
                    <span className="text-5xl font-bold text-gold">王</span>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <h3 className="text-3xl font-bold text-gray-900">王老师</h3>
                  <p className="text-oxford-blue font-semibold mt-2 text-xl">澳洲八大名校硕士</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <span className="badge badge-secondary text-lg">澳洲留学</span>
                    <span className="badge badge-secondary text-lg">移民政策</span>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <p className="text-gray-600 text-center text-lg leading-relaxed">
                  澳洲留学专家，熟悉澳洲教育体系和移民政策。成功帮助200+学生实现留学澳洲梦想，尤其擅长商科和IT类专业申请。
                </p>
              </div>
              <div className="mt-8">
                <h4 className="text-xl font-bold text-gray-900 text-center">教育背景</h4>
                <ul className="mt-4 space-y-2">
                  <li className="text-gray-600 text-center text-lg">墨尔本大学硕士</li>
                  <li className="text-gray-600 text-center text-lg">悉尼大学学士</li>
                  <li className="text-gray-600 text-center text-lg">上海交通大学学士</li>
                </ul>
              </div>
              <div className="mt-8">
                <h4 className="text-xl font-bold text-gray-900 text-center">擅长领域</h4>
                <ul className="mt-4 space-y-2">
                  <li className="text-gray-600 text-center text-lg">澳洲留学申请</li>
                  <li className="text-gray-600 text-center text-lg">移民政策解读</li>
                  <li className="text-gray-600 text-center text-lg">学习规划指导</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 导师特色 */}
        <div className="mt-20 card">
          <div className="card-body">
            <h2 className="text-3xl font-bold text-oxford-blue text-center mb-12">我们的服务特色</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="text-center">
                <div className="flex justify-center">
                  <div className="h-20 w-20 rounded-full bg-oxford-blue flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mt-6">专业资质</h3>
                <p className="text-gray-600 mt-4 text-lg">
                  所有导师均拥有海外名校学位，具备丰富的申请经验和专业知识
                </p>
              </div>
              <div className="text-center">
                <div className="flex justify-center">
                  <div className="h-20 w-20 rounded-full bg-oxford-blue flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mt-6">个性化服务</h3>
                <p className="text-gray-600 mt-4 text-lg">
                  根据每位学生的背景和目标，量身定制最适合的申请方案
                </p>
              </div>
              <div className="text-center">
                <div className="flex justify-center">
                  <div className="h-20 w-20 rounded-full bg-oxford-blue flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mt-6">全程跟踪</h3>
                <p className="text-gray-600 mt-4 text-lg">
                  从申请到入学，提供一站式服务，确保每个环节都得到专业指导
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA部分 */}
        <div className="mt-20 card bg-gradient-to-r from-oxford-blue to-oxford-blue-light">
          <div className="card-body text-center">
            <h2 className="text-3xl font-bold text-white mb-6">与导师面对面交流</h2>
            <p className="text-xl text-gray-200 mb-10 max-w-3xl mx-auto">
              预约免费咨询，让专业导师为您解答留学疑问，制定个性化申请策略。
            </p>
            <div className="flex justify-center gap-6">
              <Link href="/services" className="btn btn-secondary btn-lg px-8 py-4 text-lg font-semibold">
                预约咨询
              </Link>
              <Link href="/students" className="btn btn-outline btn-lg px-8 py-4 text-lg font-semibold text-white border-white hover:text-oxford-blue hover:bg-white">
                查看成功案例
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-oxford-blue-dark text-gray-300 py-12">
        <div className="container">
          <div className="text-center">
            <p className="text-lg">&copy; 2025 留学咨询服务. 保留所有权利.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}