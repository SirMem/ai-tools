export const downloadImage = async (url: string, filename: string = 'ai-image.png') => {
    try {
      // 1. 获取图片数据
      const response = await fetch(url);
      const blob = await response.blob();
  
      // 2. 创建一个临时的URL指向这个blob对象
      const objectUrl = window.URL.createObjectURL(blob);
  
      // 3. 创建一个隐藏的<a>标签并触发点击
      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      
      // 4. 清理
      document.body.removeChild(a);
      window.URL.revokeObjectURL(objectUrl);
    } catch (error) {
      console.error('Download failed:', error);
      // 如果因为CORS等问题失败，尝试在新标签页打开
      window.open(url, '_blank');
    }
  };