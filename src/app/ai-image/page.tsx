'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Download, Loader2, Image as ImageIcon } from 'lucide-react';
import { downloadImage } from '@/utils/imageHandler';

export default function AiImagePage() {
  const [prompt, setPrompt] = useState('');
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError('请输入画面描述');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            prompt: prompt,
            user: 'user' 
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '生成图片失败');
      }

      const data = await response.json();
      // 假设API返回 { images: [{url: '...'}, {url: '...'}] } 或 { images: ['url1', 'url2'] }
      const imageData = data.images || [];

      const urls = imageData.map((image: any) => {
          if (typeof image === 'string') {
              return image;
          }
          if (image && typeof image.url === 'string') {
              return image.url;
          }
          return null;
      }).filter((url: string | null) => url !== null);

      if (urls.length === 0 && imageData.length > 0) {
          throw new Error('未能从API响应中解析出有效的图片URL');
      }

      setGeneratedImages(urls);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* 左侧控制面板 */}
      <div className="w-full max-w-md p-8 bg-white shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-black">AI 绘画</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
              画面描述
            </label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="(选填: 1.2)，最佳质量、杰作、高分辨率、超精细..."
              className="w-full h-32 p-2 border text-black border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              rows={5}
            />
          </div>
          
          {/* 其他控件，如风格、尺寸等可以加在这里 */}
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-300 flex items-center justify-center transition-colors"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                生成中...
              </>
            ) : (
              '开始创作'
            )}
          </button>
        </form>
        {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
      </div>

      {/* 右侧结果展示区 */}
      <div className="flex-1 p-8 flex flex-col items-center justify-center bg-gray-50">
        {error && !isLoading && (
          <div className="text-center text-red-500 mb-4">
            <p><strong>生成出错了：</strong></p>
            <p>{error}</p>
          </div>
        )}
        {isLoading && (
          <div className="text-center">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-gray-500" />
            <p className="mt-4 text-gray-600">图片生成中，请稍候...</p>
          </div>
        )}
        
        {!isLoading && generatedImages.length === 0 && (
           <div className="text-center text-gray-500">
            <ImageIcon className="mx-auto h-24 w-24" />
            <p className="mt-4">在这里查看你创作的艺术品</p>
          </div>
        )}

        {generatedImages.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generatedImages.map((url, index) => (
              <div key={index} className="relative group">
                <Image
                  src={url}
                  alt={`Generated art ${index + 1}`}
                  width={512}
                  height={512}
                  className="rounded-lg shadow-md"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-center justify-center">
                  <button
                    onClick={() => downloadImage(url, `ai-image-${index + 1}.png`)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-gray-800 p-2 rounded-full shadow-lg"
                  >
                    <Download className="h-6 w-6" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}