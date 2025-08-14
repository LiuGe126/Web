import Link from 'next/link';

export default function Home() {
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
                <Link href="/" className="text-gold hover:text-white px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">首页</Link>
                <Link href="/projects" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">项目介绍</Link>
                <Link href="/mentors" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">导师团队</Link>
                <Link href="/students" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">优秀学员</Link>
                <Link href="/services" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">服务详情</Link>
                <Link href="/pricing" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">价格说明</Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <main className="container py-16">
        {/* 头部介绍 */}
        <div className="text-center py-20">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            专业留学咨询服务
          </h1>
          <p className="text-2xl text-gray-200 max-w-3xl mx-auto mb-12 leading-relaxed">
            为您的留学之路提供全方位专业指导，助您实现海外求学梦想
          </p>
          <div className="flex justify-center gap-6">
            <Link href="/projects" className="btn btn-secondary btn-lg px-8 py-4 text-lg font-semibold">
              了解项目
            </Link>
            <Link href="/services" className="btn btn-outline btn-lg px-8 py-4 text-lg font-semibold">
              服务详情
            </Link>
          </div>
        </div>

        {/* 服务板块 */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="card">
            <div className="card-body">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-oxford-blue text-gold mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">项目介绍</h3>
              <p className="text-gray-600 mb-6">
                详细了解我们的留学申请项目，涵盖美国、英国、澳洲等热门留学目的地
              </p>
              <Link href="/projects" className="text-oxford-blue font-semibold hover:text-gold flex items-center transition-colors duration-200">
                了解更多
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-oxford-blue text-gold mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">导师团队</h3>
              <p className="text-gray-600 mb-6">
                认识我们的专业导师团队，拥有丰富的海外求学和申请指导经验
              </p>
              <Link href="/mentors" className="text-oxford-blue font-semibold hover:text-gold flex items-center transition-colors duration-200">
                了解更多
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-oxford-blue text-gold mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">成功案例</h3>
              <p className="text-gray-600 mb-6">
                浏览往届优秀学员的成功案例，了解我们的服务成果
              </p>
              <Link href="/students" className="text-oxford-blue font-semibold hover:text-gold flex items-center transition-colors duration-200">
                了解更多
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-oxford-blue text-gold mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">价格说明</h3>
              <p className="text-gray-600 mb-6">
                了解我们的服务套餐和价格详情，选择最适合您的方案
              </p>
              <Link href="/pricing" className="text-oxford-blue font-semibold hover:text-gold flex items-center transition-colors duration-200">
                了解更多
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* 底部CTA */}
        <div className="mt-24 card">
          <div className="card-body text-center">
            <h2 className="text-3xl font-bold text-oxford-blue mb-6">开启您的留学之旅</h2>
            <p className="text-gray-600 text-xl mb-10 max-w-3xl mx-auto leading-relaxed">
              立即联系我们，获取免费的留学规划咨询，让专业的导师团队为您量身定制最适合的留学方案。
            </p>
            <div className="flex justify-center gap-6">
              <Link href="/services" className="btn btn-secondary btn-lg px-10 py-4 text-lg font-semibold">
                立即咨询
              </Link>
              <Link href="/pricing" className="btn btn-outline btn-lg px-10 py-4 text-lg font-semibold">
                查看套餐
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