import { NextResponse } from 'next/server';
export async function POST(request: Request) {
  const { prompt, user } = await request.json();

  if (!prompt) {
    return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
  }

  // 从环境变量中获取API密钥和URL
  const apiKey = process.env.DIFY_API_KEY;
  const apiUrl = process.env.DIFY_IMAGE_API_URL;

  if (!apiKey || !apiUrl) {
    return NextResponse.json({ error: 'API key or URL is not configured' }, { status: 500 });
  }

  // Dify API的请求体结构
  const body = {
    inputs: {
      "prompt": prompt,

    },
    response_mode: 'blocking', 
    user: user || 'nextjs-user', 
  };

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Dify API Error:', errorText);
      return NextResponse.json({ error: `API request failed: ${errorText}` }, { status: response.status });
    }

    const data = await response.json();
    
    const imageUrls = data.outputs.image_url; // 替换成Dify工作流的实际输出变量名

    return NextResponse.json({ images: imageUrls });

  } catch (error) {
    console.error('Request failed:', error);
    return NextResponse.json({ error: 'An unexpected error occurred' }, { status: 500 });
  }
}