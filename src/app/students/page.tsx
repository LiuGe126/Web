import Link from 'next/link';

export default function Students() {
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
                <Link href="/mentors" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">导师团队</Link>
                <Link href="/students" className="text-gold hover:text-white px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">优秀学员</Link>
                <Link href="/services" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">服务详情</Link>
                <Link href="/pricing" className="text-gray-300 hover:text-gold px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200">价格说明</Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="container py-10 sm:py-8">
        {/* 页面头部 */}
        <div className="text-center py-10 sm:py-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold text-oxford-blue mb-5 sm:w-14 sm:h-14">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-5 sm:text-2xl">
            往年优秀学员案例
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto sm:text-base">
            查看往届优秀学员案例，了解我们的服务质量
          </p>
        </div>

        {/* 分类标签 */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button className="px-6 py-3 bg-gold text-oxford-blue font-semibold rounded-full hover:bg-gold-light transition-all duration-300 transform hover:-translate-y-1 shadow-md sm:px-5 sm:py-2.5">
            全部案例
          </button>
          <button className="px-6 py-3 bg-white text-oxford-blue font-semibold rounded-full hover:bg-gold-light hover:text-oxford-blue transition-all duration-300 transform hover:-translate-y-1 shadow sm:px-5 sm:py-2.5">
            美国本科
          </button>
          <button className="px-6 py-3 bg-white text-oxford-blue font-semibold rounded-full hover:bg-gold-light hover:text-oxford-blue transition-all duration-300 transform hover:-translate-y-1 shadow sm:px-5 sm:py-2.5">
            英国研究生
          </button>
          <button className="px-6 py-3 bg-white text-oxford-blue font-semibold rounded-full hover:bg-gold-light hover:text-oxford-blue transition-all duration-300 transform hover:-translate-y-1 shadow sm:px-5 sm:py-2.5">
            澳洲留学
          </button>
          <button className="px-6 py-3 bg-white text-oxford-blue font-semibold rounded-full hover:bg-gold-light hover:text-oxford-blue transition-all duration-300 transform hover:-translate-y-1 shadow sm:px-5 sm:py-2.5">
            商科
          </button>
          <button className="px-6 py-3 bg-white text-oxford-blue font-semibold rounded-full hover:bg-gold-light hover:text-oxford-blue transition-all duration-300 transform hover:-translate-y-1 shadow sm:px-5 sm:py-2.5">
            理工科
          </button>
        </div>

        {/* 学员案例网格 */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:mt-10 sm:gap-5">
          {/* 学员案例1 */}
          <div className="card group">
            <div className="card-body">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-r from-oxford-blue to-oxford-blue-light flex items-center justify-center group-hover:from-gold group-hover:to-gold-light transition-all duration-300 sm:h-12 sm:w-12">
                    <span className="text-lg font-bold text-gold group-hover:text-oxford-blue sm:text-base">王</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-gray-900 sm:text-base">王同学</h3>
                  <div className="flex items-center mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gold mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-gold font-semibold text-sm">哈佛大学</p>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-gray-600">
                  GPA 3.2，托福95分，在我们的帮助下成功获得哈佛大学计算机科学专业的录取通知书。
                </p>
              </div>
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900">录取专业</h4>
                <p className="text-gray-600">计算机科学</p>
              </div>
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900">服务项目</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="badge badge-secondary">美国本科申请</span>
                  <span className="badge badge-secondary">文书指导</span>
                  <span className="badge badge-secondary">面试培训</span>
                </div>
              </div>
              <div className="mt-6">
                <blockquote className="border-l-4 border-gold pl-4 italic text-gray-600">
                  "感谢导师团队的专业指导，让我能够成功进入梦校。整个申请过程都很顺利，特别是文书写作部分给了我很大帮助。"
                </blockquote>
              </div>
            </div>
          </div>

          {/* 学员案例2 */}
          <div className="card group">
            <div className="card-body">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-r from-oxford-blue to-oxford-blue-light flex items-center justify-center group-hover:from-gold group-hover:to-gold-light transition-all duration-300 sm:h-12 sm:w-12">
                    <span className="text-lg font-bold text-gold group-hover:text-oxford-blue sm:text-base">李</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-gray-900 sm:text-base">李同学</h3>
                  <div className="flex items-center mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gold mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-gold font-semibold text-sm">剑桥大学</p>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-gray-600">
                  本科双非院校，均分80分，在我们的帮助下成功获得剑桥大学金融学专业的录取通知书。
                </p>
              </div>
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900">录取专业</h4>
                <p className="text-gray-600">金融学</p>
              </div>
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900">服务项目</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="badge badge-secondary">英国研究生申请</span>
                  <span className="badge badge-secondary">专业选择</span>
                  <span className="badge badge-secondary">文书指导</span>
                </div>
              </div>
              <div className="mt-6">
                <blockquote className="border-l-4 border-gold pl-4 italic text-gray-600">
                  "作为双非背景的学生，能进入剑桥大学是我从未想过的。感谢导师的专业指导和鼓励，让我相信自己可以做到。"
                </blockquote>
              </div>
            </div>
          </div>

          {/* 学员案例3 */}
          <div className="card group">
            <div className="card-body">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-r from-oxford-blue to-oxford-blue-light flex items-center justify-center group-hover:from-gold group-hover:to-gold-light transition-all duration-300 sm:h-12 sm:w-12">
                    <span className="text-lg font-bold text-gold group-hover:text-oxford-blue sm:text-base">张</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-gray-900 sm:text-base">张同学</h3>
                  <div className="flex items-center mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gold mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-gold font-semibold text-sm">墨尔本大学</p>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-gray-600">
                  高中毕业生，雅思6.0分，在我们的帮助下成功获得墨尔本大学会计学专业的录取通知书。
                </p>
              </div>
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900">录取专业</h4>
                <p className="text-gray-600">会计学</p>
              </div>
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900">服务项目</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="badge badge-secondary">澳洲留学申请</span>
                  <span className="badge badge-secondary">签证指导</span>
                  <span className="badge badge-secondary">行前准备</span>
                </div>
              </div>
              <div className="mt-6">
                <blockquote className="border-l-4 border-gold pl-4 italic text-gray-600">
                  "从选校到签证，老师们都给了我详细的指导。特别是签证部分，让我少走了很多弯路。现在在澳洲学习很顺利，感谢老师们！"
                </blockquote>
              </div>
            </div>
          </div>

          {/* 学员案例4 */}
          <div className="card group">
            <div className="card-body">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-r from-oxford-blue to-oxford-blue-light flex items-center justify-center group-hover:from-gold group-hover:to-gold-light transition-all duration-300 sm:h-12 sm:w-12">
                    <span className="text-lg font-bold text-gold group-hover:text-oxford-blue sm:text-base">陈</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-gray-900 sm:text-base">陈同学</h3>
                  <div className="flex items-center mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gold mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-gold font-semibold text-sm">斯坦福大学</p>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-gray-600">
                  GPA 3.5，GRE 320分，在我们的帮助下成功获得斯坦福大学电子工程专业的录取通知书及全额奖学金。
                </p>
              </div>
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900">录取专业</h4>
                <p className="text-gray-600">电子工程</p>
              </div>
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900">服务项目</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="badge badge-secondary">美国研究生申请</span>
                  <span className="badge badge-secondary">奖学金申请</span>
                  <span className="badge badge-secondary">科研背景提升</span>
                </div>
              </div>
              <div className="mt-6">
                <blockquote className="border-l-4 border-gold pl-4 italic text-gray-600">
                  "能够获得斯坦福的全额奖学金是我最大的梦想。感谢导师团队帮我提升了科研背景，让我的申请材料更加出色。"
                </blockquote>
              </div>
            </div>
          </div>

          {/* 学员案例5 */}
          <div className="card group">
            <div className="card-body">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-r from-oxford-blue to-oxford-blue-light flex items-center justify-center group-hover:from-gold group-hover:to-gold-light transition-all duration-300 sm:h-12 sm:w-12">
                    <span className="text-lg font-bold text-gold group-hover:text-oxford-blue sm:text-base">刘</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-gray-900 sm:text-base">刘同学</h3>
                  <div className="flex items-center mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gold mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-gold font-semibold text-sm">伦敦政治经济学院</p>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-gray-600">
                  本科财经类院校，均分85分，在我们的帮助下成功获得伦敦政治经济学院经济学专业的录取通知书。
                </p>
              </div>
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900">录取专业</h4>
                <p className="text-gray-600">经济学</p>
              </div>
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900">服务项目</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="badge badge-secondary">英国研究生申请</span>
                  <span className="badge badge-secondary">专业选择</span>
                  <span className="badge badge-secondary">文书指导</span>
                </div>
              </div>
              <div className="mt-6">
                <blockquote className="border-l-4 border-gold pl-4 italic text-gray-600">
                  "LSE是我一直梦寐以求的学校。感谢导师帮我选择了最适合我的专业方向，并在文书写作上给予了专业指导。"
                </blockquote>
              </div>
            </div>
          </div>

          {/* 学员案例6 */}
          <div className="card group">
            <div className="card-body">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-r from-oxford-blue to-oxford-blue-light flex items-center justify-center group-hover:from-gold group-hover:to-gold-light transition-all duration-300 sm:h-12 sm:w-12">
                    <span className="text-lg font-bold text-gold group-hover:text-oxford-blue sm:text-base">赵</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-gray-900 sm:text-base">赵同学</h3>
                  <div className="flex items-center mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gold mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-gold font-semibold text-sm">悉尼大学</p>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-gray-600">
                  专科毕业生，工作经验3年，在我们的帮助下成功获得悉尼大学商业分析专业的录取通知书。
                </p>
              </div>
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900">录取专业</h4>
                <p className="text-gray-600">商业分析</p>
              </div>
              <div className="mt-4">
                <h4 className="text-md font-medium text-gray-900">服务项目</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="badge badge-secondary">澳洲留学申请</span>
                  <span className="badge badge-secondary">专升硕</span>
                  <span className="badge badge-secondary">职业规划</span>
                </div>
              </div>
              <div className="mt-6">
                <blockquote className="border-l-4 border-gold pl-4 italic text-gray-600">
                  "作为一名专科生，我从未想过能进入澳洲八大名校。感谢老师帮我规划了清晰的职业发展路径，让我明确了留学目标。"
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        {/* 成功数据 */}
        <div className="mt-16 card sm:mt-12">
          <div className="card-body">
            <h2 className="text-2xl font-bold text-oxford-blue text-center mb-8 sm:text-xl sm:mb-6">我们的成功数据</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-5 bg-gradient-to-br from-oxford-blue to-oxford-blue-light rounded-xl text-white shadow-lg transform transition-all duration-300 hover:scale-105 sm:p-4">
                <div className="text-3xl font-bold text-gold sm:text-2xl">500+</div>
                <div className="text-gray-200 mt-2 text-sm">成功案例</div>
              </div>
              <div className="text-center p-5 bg-gradient-to-br from-gold to-gold-light rounded-xl text-oxford-blue shadow-lg transform transition-all duration-300 hover:scale-105 sm:p-4">
                <div className="text-3xl font-bold sm:text-2xl">98%</div>
                <div className="mt-2 text-sm">满意度</div>
              </div>
              <div className="text-center p-5 bg-gradient-to-br from-oxford-blue to-oxford-blue-light rounded-xl text-white shadow-lg transform transition-all duration-300 hover:scale-105 sm:p-4">
                <div className="text-3xl font-bold text-gold sm:text-2xl">50+</div>
                <div className="text-gray-200 mt-2 text-sm">合作院校</div>
              </div>
              <div className="text-center p-5 bg-gradient-to-br from-gold to-gold-light rounded-xl text-oxford-blue shadow-lg transform transition-all duration-300 hover:scale-105 sm:p-4">
                <div className="text-3xl font-bold sm:text-2xl">10</div>
                <div className="mt-2 text-sm">年经验</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA部分 */}
        <div className="mt-16 card bg-gradient-to-r from-oxford-blue to-oxford-blue-light sm:mt-12">
          <div className="card-body text-center py-12 sm:py-10">
            <h2 className="text-2xl font-bold text-white mb-5 sm:text-xl">开启您的成功之路</h2>
            <p className="text-gray-200 mb-8 max-w-2xl mx-auto text-lg sm:text-base sm:mb-6">
              立即联系我们，获取免费的留学规划咨询，让专业的导师团队为您量身定制最适合的留学方案。
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-5 sm:gap-4">
              <Link href="/services" className="btn btn-secondary px-8 py-3.5 text-lg font-semibold sm:px-6 sm:py-3 sm:text-base">
                立即咨询
              </Link>
              <Link href="/mentors" className="btn btn-outline text-white border-2 border-white hover:bg-white hover:text-oxford-blue px-8 py-3.5 text-lg font-semibold sm:px-6 sm:py-3 sm:text-base">
                认识导师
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