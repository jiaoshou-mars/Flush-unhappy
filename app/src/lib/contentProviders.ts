export const localQuotePool: Record<string, string[]> = {
  工作: [
    '不是每一封消息都值得立刻回复，也不是每一个需求都配得上你的内耗。',
    '今天的你不是打印机，不需要把所有人的情绪都输出一遍。',
    '工作可以很急，但你的心不必永远加班。',
  ],
  感情: [
    '真正在意你的人，不会让你靠猜谜维持安全感。',
    '爱不是反复证明自己值得被爱，先把自己从委屈里捞出来。',
    '有些沉默不是答案，只是提醒你把注意力还给自己。',
  ],
  瞎焦虑: [
    '把明天的问题留给明天的你，今天的你先负责呼吸。',
    '焦虑很会写剧本，但你不一定要买票入场。',
    '如果脑子开始放灾难片，就先按一下暂停键。',
  ],
  就是烦: [
    '有些烦不需要解释，能被冲走就已经很了不起。',
    '今天允许自己不讲道理，马桶君负责讲水压。',
    '烦不是故障，只是心情缓存太满了。',
  ],
  社交电量低: [
    '低电量不是故障，是身体在提醒你回到自己身边。',
    '你不需要随时在线，离线休息也是一种自我保护。',
    '把社交通知关小一点，让自己重新充会儿电。',
  ],
  其他: [
    '坏情绪来过，但它不负责定义今天的结尾。',
    '你可以暂时没有答案，但你已经完成了一次清理。',
    '今天先不追究原因，先让心里松一口气。',
  ],
}

export const localIllustrationPool = [
  {
    title: '马桶君为你选了一幅画',
    body: '这是一片被冲刷过的云。希望你看完以后，心里也能空出一点点晴天。',
    accent: '截图留念：这张画只负责今天哄你一下。',
    imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    fallbackImageUrl: `${import.meta.env.BASE_URL}assets/receipt/receipt-sky.jpg`,
    imageAlt: '被冲刷过的云和晴天',
  },
  {
    title: '马桶君为你捞起一块晚霞',
    body: '坏情绪走后，天空还是会补色。今天这块柔软的颜色先借给你。',
    accent: '保存这张回执，提醒自己已经下班。',
    imageUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80',
    fallbackImageUrl: `${import.meta.env.BASE_URL}assets/receipt/receipt-sunset.jpg`,
    imageAlt: '柔软晚霞和远山',
  },
  {
    title: '下水道出口的海',
    body: '你的不开心已经漂远了，别追。让它去海里当一朵不会回来的浪。',
    accent: '此画仅今日有效，适合截图当心情证据。',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    fallbackImageUrl: `${import.meta.env.BASE_URL}assets/receipt/receipt-sea.jpg`,
    imageAlt: '下水道出口的蓝色海面',
  },
]

export const localToiletLetters = [
  '我认真读完了“{content}”。这件事确实很烦，但你已经把它交给我了。接下来请把肩膀放低一点，去喝口水。',
  '关于“{content}”，马桶君的处理意见是：已收件，已冲走，不建议继续在脑内复播。',
  '我把“{content}”装进下水道快递了。预计送达地点：不值得你继续消耗的远方。',
  '“{content}”已经被我盖章回收。你可以不用立刻变好，只要先别继续为难自己。',
]

export const providerRoadmap = {
  quoteProvider: 'localQuotePool now; replace with curated quote JSON, public quote API, or AI-generated quote later.',
  imageProvider: 'Unsplash imageUrl now with local JPG fallbackImageUrl; replace with curated assets/CDN JSON/AI image generation later.',
  tipsProvider: 'local templates now; replace with AI summary/reply generation later.',
}

