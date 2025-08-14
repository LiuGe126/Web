import Link from 'next/link';

export default function Projects() {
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
                <Link href="/projects" className="text-gold hover:text-white px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">项目介绍</Link>
                <Link href="/mentors" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">导师团队</Link>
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
            留学项目介绍
          </h1>
          <p className="text-2xl text-gray-200 max-w-3xl mx-auto">
            了解我们的留学项目详情，选择最适合您的留学路径
          </p>
        </div>

        <div className="mt-16 space-y-16">
          {/* 项目1 */}
          <div className="card">
            <div className="md:flex">
              <div className="md:flex-shrink-0 md:w-1/3 bg-gradient-to-r from-oxford-blue to-oxford-blue-light flex items-center justify-center p-10">
                <div className="text-center">
                  <div className="text-gold text-6xl font-bold mb-4">USA</div>
                  <h3 className="text-white text-2xl font-semibold">美国留学</h3>
                </div>
              </div>
              <div className="p-10 md:w-2/3">
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-bold text-gray-900">美国本科申请项目</h2>
                  <span className="badge badge-primary text-lg">热门</span>
                </div>
                <p className="mt-6 text-gray-600 text-lg leading-relaxed">
                  为高中生提供全方位的美国本科申请服务，包括选校指导、文书写作、面试准备等。我们的专业团队将帮助您进入理想的美国大学。
                </p>
                <div className="mt-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">服务内容</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">个性化选校方案（5-8所院校）</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">个人陈述与Essay写作指导</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">推荐信写作指导</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">面试培训与模拟</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">申请材料审核与提交</p>
                    </li>
                  </ul>
                </div>
                <div className="mt-10 flex flex-wrap gap-4">
                  <span className="badge badge-secondary text-lg">Top 50</span>
                  <span className="badge badge-secondary text-lg">文理学院</span>
                  <span className="badge badge-secondary text-lg">艺术类院校</span>
                </div>
              </div>
            </div>
          </div>

          {/* 项目2 */}
          <div className="card">
            <div className="md:flex">
              <div className="md:flex-shrink-0 md:w-1/3 bg-gradient-to-r from-oxford-blue to-oxford-blue-light flex items-center justify-center p-10">
                <div className="text-center">
                  <div className="text-gold text-6xl font-bold mb-4">UK</div>
                  <h3 className="text-white text-2xl font-semibold">英国留学</h3>
                </div>
              </div>
              <div className="p-10 md:w-2/3">
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-bold text-gray-900">英国研究生申请项目</h2>
                  <span className="badge badge-primary text-lg">热门</span>
                </div>
                <p className="mt-6 text-gray-600 text-lg leading-relaxed">
                  为本科毕业生提供英国研究生申请服务，包括专业选择、申请材料准备、签证指导等。我们的专业团队将帮助您进入理想的英国大学。
                </p>
                <div className="mt-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">服务内容</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">专业与院校选择指导</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">Personal Statement写作指导</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">推荐信写作指导</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">申请材料准备与提交</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">签证申请指导</p>
                    </li>
                  </ul>
                </div>
                <div className="mt-10 flex flex-wrap gap-4">
                  <span className="badge badge-secondary text-lg">G5精英</span>
                  <span className="badge badge-secondary text-lg">罗素集团</span>
                  <span className="badge badge-secondary text-lg">艺术类院校</span>
                </div>
              </div>
            </div>
          </div>

          {/* 项目3 */}
          <div className="card">
            <div className="md:flex">
              <div className="md:flex-shrink-0 md:w-1/3 bg-gradient-to-r from-oxford-blue to-oxford-blue-light flex items-center justify-center p-10">
                <div className="text-center">
                  <div className="text-gold text-6xl font-bold mb-4">AUS</div>
                  <h3 className="text-white text-2xl font-semibold">澳洲留学</h3>
                </div>
              </div>
              <div className="p-10 md:w-2/3">
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-bold text-gray-900">澳洲留学申请项目</h2>
                </div>
                <p className="mt-6 text-gray-600 text-lg leading-relaxed">
                  为高中生和本科毕业生提供澳洲留学申请服务，包括院校选择、申请材料准备、签证指导等。我们的专业团队将帮助您进入理想的澳洲大学。
                </p>
                <div className="mt-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">服务内容</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">院校与专业选择指导</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">申请材料准备与提交</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">签证申请指导</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">住宿与生活指导</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-2">
                        <div className="h-6 w-6 rounded-full bg-gold flex items-center justify-center">
                          <svg className="h-4 w-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <p className="ml-4 text-gray-600 text-lg">行前准备与文化适应</p>
                    </li>
                  </ul>
                </div>
                <div className="mt-10 flex flex-wrap gap-4">
                  <span className="badge badge-secondary text-lg">八大名校</span>
                  <span className="badge badge-secondary text-lg">四星级大学</span>
                  <span className="badge badge-secondary text-lg">TAFE学院</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA部分 */}
        <div className="mt-20 card bg-gradient-to-r from-oxford-blue to-oxford-blue-light">
          <div className="card-body text-center">
            <h2 className="text-3xl font-bold text-white mb-6">需要更多项目信息？</h2>
            <p className="text-xl text-gray-200 mb-10 max-w-3xl mx-auto">
              我们的留学专家团队随时为您解答疑问，提供个性化的留学规划建议。
            </p>
            <div className="flex justify-center gap-6">
              <Link href="/services" className="btn btn-secondary btn-lg px-8 py-4 text-lg font-semibold">
                立即咨询
              </Link>
              <Link href="/pricing" className="btn btn-outline btn-lg px-8 py-4 text-lg font-semibold text-white border-white hover:text-oxford-blue hover:bg-white">
                查看价格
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