
import { NavData } from './types';

export const NAV_DATA: NavData = {
  categories: [
    {
      id: "ai-general",
      title: "AI 综合",
      iconName: "BrainCircuit",
      items: [
        { text: "Google AI Studio", href: "https://aistudio.google.com/", description: "谷歌Gemini开发平台", priceTag: "免费（需要魔法）" },
        { text: "即梦AI", href: "https://jimeng.jianying.com/", description: "字节跳动旗下图像视频生成", priceTag: "免费/付费" },
        { text: "商汤科技 Seko", href: "https://seko.sensetime.com/explore", description: "商汤日日新大模型体系", priceTag: "免费/付费" },
        { text: "ChatGPT", href: "https://chatgpt.com/", description: "OpenAI 官方对话", priceTag: "免费/付费（需要魔法）" },
        { text: "DeepSeek", href: "https://chat.deepseek.com/", description: "深度求索，国产之光", priceTag: "免费" },
        { text: "Gemini", href: "https://gemini.google.com/app", description: "谷歌原生对话AI", priceTag: "免费/付费（需要魔法）" },
        { text: "通义千问", href: "https://tongyi.aliyun.com/", description: "阿里大模型", priceTag: "免费" },
        { text: "Kimi", href: "https://kimi.moonshot.cn/", description: "长文档处理专家", priceTag: "免费" },
        { text: "豆包", href: "https://www.doubao.com/", description: "字节跳动对话助手", priceTag: "免费" },
        { text: "腾讯混元", href: "https://hunyuan.tencent.com/", description: "腾讯全链路自研大模型", priceTag: "免费/付费" }
      ]
    },
    {
      id: "aigc",
      title: "AIGC",
      iconName: "Palette",
      items: [
        { text: "通义万相", href: "https://tongyi.aliyun.com/wan/explore/", description: "阿里AI绘画创作平台", priceTag: "免费/付费" },
        { text: "可灵AI", href: "https://klingai.kuaishou.com/", description: "快手出品视频生成", priceTag: "免费/付费" },
        { text: "即梦AI", href: "https://jimeng.jianying.com/", description: "一站式AI创作平台", priceTag: "免费/付费" },
        { text: "海螺视频", href: "https://hailuoai.com/video", description: "MiniMax视频模型", priceTag: "免费/付费" },
        { text: "腾讯混元", href: "https://hunyuan.tencent.com/", description: "腾讯全链路自研大模型", priceTag: "免费/付费" },
        { text: "LiblibAI", href: "https://www.liblib.art/", description: "国内最大的模型站", priceTag: "免费" },
        { text: "Midjourney", href: "https://www.midjourney.com/", description: "AI绘画行业标杆", priceTag: "付费（需要魔法）" },
        { text: "星流", href: "https://www.xingliu.art/", description: "国产AI绘画", priceTag: "免费/付费" },
        { text: "Vidu", href: "https://www.vidu.cn/home/recommend/", description: "生数科技长视频生成", priceTag: "免费/付费" },
        { text: "Runway", href: "https://runwayml.com/", description: "Gen-3 视频生成", priceTag: "付费（需要魔法）" }
      ]
    },
    {
      id: "audio",
      title: "AI 音频",
      iconName: "Music",
      items: [
        { text: "配音神器", href: "https://peiyinshenqi.com/", description: "专业的AI配音工具", priceTag: "收费" },
        { text: "MiniMax", href: "https://www.minimaxi.com/audio/", description: "MiniMax旗下语音生成", priceTag: "免费/付费" },
        { text: "TTSMaker", href: "https://ttsmaker.com/", description: "免费文本转语音工具", priceTag: "免费" },
        { text: "Noiz AI", href: "https://noiz.ai/landing/", description: "AI语音创作工具", priceTag: "免费/付费（需要魔法）" },
        { text: "讯飞配音", href: "https://peiyin.xunfei.cn/", description: "科大讯飞专业配音", priceTag: "收费" },
        { text: "DubbingX", href: "https://www.dubbingx.com/", description: "AI视频配音翻译", priceTag: "收费" },
        { text: "熊猫办公AI", href: "https://www.tukuppt.com/ai/", description: "办公创意与配音辅助", priceTag: "收费" }
      ]
    },
    {
      id: "digital-human",
      title: "数字人",
      iconName: "UserSquare",
      items: [
        { text: "HeyGen", href: "https://www.heygen.com/", description: "AI视频生成与数字人", priceTag: "付费（需要魔法）" },
        { text: "即梦AI", href: "https://jimeng.jianying.com/ai-tool/home/?type=digitalHuman/", description: "即梦数字人", priceTag: "免费/付费" },
        { text: "腾讯智影", href: "https://zenvideo.qq.com/", description: "云端智能视频创作", priceTag: "免费/付费" }
      ]
    },
    {
      id: "remove-watermark",
      title: "去除水印",
      iconName: "Eraser",
      items: [
        { text: "百度AI图片助手", href: "https://image.baidu.com/search/index?tn=baiduimage&ipn=r&ct=201326592&cl=2&lm=-1&st=-1&fm=detail&fr=baiduimageedit&hs=0&xthttps=111110&sf=1&fmq=1713767239197_R&pv=&ic=0&nc=1&z=&se=&showtab=0&fb=0&width=&height=&face=0&istype=2&ie=utf-8&word=bdaitpzs%E7%99%BE%E5%BA%A6AI%E5%9B%BE%E7%89%87%E5%8A%A9%E6%89%8Bbdaitpzs&oq=%E5%9B%BE%E7%89%87&rsp=-1&lid=10069686546447852841&toolType=3/", description: "百度AI图片助手", priceTag: "免费" },
        { text: "水印云", href: "https://www.shuiyinyun.com/tools/#/editor/videoToText/", description: "专业去水印/加水印", priceTag: "免费/付费" }
      ]
    },
    {
      id: "address-parse",
      title: "地址解析",
      iconName: "MapPin",
      items: [
        { text: "GreenVideo", href: "https://greenvideo.cc/", description: "视频下载", priceTag: "免费" }
      ]
    },
    {
      id: "video-summary",
      title: "视频总结",
      iconName: "FileVideo",
      items: [
        { text: "BibiGPT", href: "https://bibigpt.co/", description: "音视频AI一键总结", priceTag: "免费/付费（需要魔法）" },
        { text: "通义效率", href: "https://www.qianwen.com/creations/folders/0/", description: "视频解析", priceTag: "免费" }
      ]
    },
    {
      id: "tools",
      title: "实用工具",
      iconName: "Wrench",
      items: [
        { text: "Google", href: "https://www.google.com/", description: "搜索工具", priceTag: "免费（需要魔法）" },
        { text: "GitHub", href: "https://github.com/", description: "代码托管平台", priceTag: "免费（需要魔法）" },
        { text: "Hugging Face", href: "https://huggingface.co/", description: "AI模型开源社区", priceTag: "免费（需要魔法）" },
        { text: "Tool.lu", href: "https://tool.lu/", description: "在线工具集合", priceTag: "免费（需要魔法）" }
      ]
    },
    {
      id: "cloud",
      title: "云平台",
      iconName: "Cloud",
      items: [
        { text: "腾讯云", href: "https://cloud.tencent.com/", description: "产业智变 云启未来", priceTag: "付费" },
        { text: "阿里云", href: "https://www.aliyun.com/", description: "为了无法计算的价值", priceTag: "付费" },
        { text: "阿里云百炼", href: "https://bailian.aliyun.com/", description: "一站式大模型应用开发平台", priceTag: "付费" },
        { text: "火山引擎", href: "https://www.volcengine.com/", description: "字节跳动旗下云服务", priceTag: "付费" },
        { text: "华为云", href: "https://huaweicloud.com/", description: "一切皆服务", priceTag: "付费" }
      ]
    },
    {
      id: "video",
      title: "视频平台",
      iconName: "Video",
      items: [
        { text: "哔哩哔哩", href: "https://www.bilibili.com/", description: "B站，干杯！", priceTag: "免费" },
        { text: "抖音", href: "https://www.douyin.com/", description: "记录美好生活", priceTag: "免费" },
        { text: "快手", href: "https://www.kuaishou.com/", description: "拥抱每一种生活", priceTag: "免费" },
        { text: "视频号", href: "https://channels.weixin.qq.com/", description: "微信视频号创作平台", priceTag: "免费" },
        { text: "YouTube", href: "https://www.youtube.com/", description: "全球最大的视频网站", priceTag: "免费（需要魔法）" }
      ]
    },
    {
      id: "remote",
      title: "远程工作",
      iconName: "Briefcase",
      items: [
        { text: "程序员客栈", href: "https://www.proginn.com/", description: "互联网远程工作中心", priceTag: "免费/付费" },
        { text: "Upwork", href: "https://www.upwork.com/", description: "全球最大自由职业平台", priceTag: "免费/付费（需要魔法）" },
        { text: "电鸭社区", href: "https://eleduck.com/", description: "国内最早的远程工作社区", priceTag: "免费" }
      ]
    }
  ]
};
