'use client'; 

import { useState } from 'react';
import { ToolCard } from '@/components/ToolCard';
import { Flame, Image, MessageSquare, Video } from 'lucide-react';

// 1. 定义侧边栏分类数据
const sidebarCategories = [
  { id: 'hot-tools', name: '热门工具', icon: Flame },
  { id: 'ai-image-tools', name: 'AI图像', icon: Image },
  { id: 'ai-chat-tools', name: 'AI对话', icon: MessageSquare },
  { id: 'ai-video-tools', name: 'AI视频', icon: Video },
];

// 2. 为工具数据添加 category 字段，方便未来筛选
const aiTools = [
  {
    href: '/ai-image',
    icon: '/icons/download.png', 
    title: 'AI 绘画',
    description: '根据文字描述生成高质量图片',
    category: 'ai-image-tools',
  },
  {
    href: '/ai-chat',
    icon: '/icons/download.png',
    title: 'AI 对话',
    description: '与先进的语言模型进行对话',
    category: 'ai-chat-tools',
  },
  // 你未来可以继续在这里添加更多工具
];


export default function Page() {
  // 3. 使用 useState 管理当前激活的分类
  const [activeCategory, setActiveCategory] = useState('ai-image-tools');

  console.log('Is ToolCard a valid component?', ToolCard);
  
  // 4. 创建点击处理函数，实现平滑滚动
  const handleCategoryClick = (targetId: string) => {
    setActiveCategory(targetId);
    const element = document.getElementById(targetId);
    if (element) {
      // scrollIntoView API 支持平滑滚动
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start', // 将元素的顶部与视口的顶部对齐
      });
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* 左侧边栏 */}
      <aside className="w-64 bg-white border-r border-gray-200 p-6 fixed h-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-8">AI 工具集</h1>
        <nav>
          <ul>
            {sidebarCategories.map((category) => {
              const Icon = category.icon;
              return (
              <li key={category.id}>
                <button
                  onClick={() => handleCategoryClick(category.id)}
                  // 5. 动态添加类名以实现激活样式和动画
                  className={`
                    w-full text-left px-4 py-2.5 rounded-lg text-md 
                    transition-all duration-300 ease-in-out flex items-center
                    ${activeCategory === category.id 
                      ? 'bg-blue-100 text-blue-700 font-bold shadow-sm' 
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                    }
                  `}
                >
                  <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
                  {category.name}
                </button>
              </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* 右侧主内容区 */}
      <main className="ml-64 flex-1 p-10">
        {/* 未来可以为其他分类创建对应的 section */}
        <section id="ai-image-tools" className="mb-12">
          <div className="text-xl font-semibold text-gray-700 mb-4 scroll-mt-24 flex items-center">
            <Image className="mr-1 h-6 w-6 flex-shrink-0" />
            <p>AI图像</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {/* 这里可以只显示 AI 图像相关的工具 */}
            {aiTools.filter(tool => tool.category === 'ai-image-tools').map((tool) => (
              <ToolCard key={tool.href} {...tool} />
            ))}
            {/* 如果没有工具，可以显示一个提示 */}
             {aiTools.filter(tool => tool.category === 'ai-image-tools').length === 0 && (
                <p className="text-gray-500">暂无该分类下的工具。</p>
            )}
          </div>
        </section>
        
        <section id="ai-chat-tools" className="mb-12">
            <div className="text-xl font-semibold text-gray-700 mb-4 scroll-mt-24 flex items-center">
              <MessageSquare className="mr-1 h-6 w-6 flex-shrink-0" />
              <p>AI对话</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
               {aiTools.filter(tool => tool.category === 'ai-chat-tools').map((tool) => (
                  <ToolCard key={tool.href} {...tool} />
                ))}
                {aiTools.filter(tool => tool.category === 'ai-chat-tools').length === 0 && (
                    <p className="text-gray-500">暂无该分类下的工具。</p>
                )}
            </div>
        </section>

        <section id="ai-video-tools" className="mb-12">
            <div className="text-xl font-semibold text-gray-700 mb-4 scroll-mt-24 flex items-center">
              <Video className="mr-1 h-6 w-6 flex-shrink-0" />
              <p>AI视频</p>
            </div>
            <p className="text-gray-500">敬请期待...</p>
        </section>

      </main>
    </div>
  );
}