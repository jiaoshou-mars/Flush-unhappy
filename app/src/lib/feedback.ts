import { localIllustrationPool, localQuotePool, localToiletLetters } from './contentProviders'
import type { Feedback, FeedbackKind, ReceiptMeta, ReceiptRarity, TipsCard } from './types'

export const maxFlushCount = 10

export const feedbacks: Record<FeedbackKind, string[]> = {
  funny: [
    '智者不入爱河，怨种疯狂干活。',
    '这破班不上也罢，先冲掉再说！',
    '你的烦恼已加入下水道豪华套餐。',
    '今日坏情绪：已被马桶无情开除。',
    '它刚刚试图挣扎，但水压不同意。',
  ],
  healing: [
    '允许自己偶尔崩溃，然后继续闪闪发光。',
    '你已经做得很好了，先喘口气。',
    '不是所有问题都要立刻解决，有些可以先放下。',
    '今天先把自己照顾好，剩下的慢慢来。',
  ],
  easterEgg: [
    '恭喜抽中隐藏彩蛋：宇宙已接收你的垃圾，并为你生成了一颗星星。',
    '下水道小精灵表示：这单我熟，包冲干净。',
    '检测到一份稀有坏情绪，已转交银河系保洁部。',
  ],
}

export const rarityLabels: Record<ReceiptRarity, string> = {
  normal: '普通回执',
  shiny: '闪光回执',
  hidden: '隐藏彩蛋',
}

export const rarityStyles: Record<ReceiptRarity, string> = {
  normal: 'bg-sky-50 text-sky-600 ring-sky-100',
  shiny: 'bg-yellow-50 text-yellow-700 ring-yellow-100',
  hidden: 'bg-pink-50 text-pink-600 ring-pink-100',
}

function pickOne<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)]
}

export function pickFeedback(): Feedback {
  const roll = Math.random()
  const kind: FeedbackKind = roll < 0.7 ? 'funny' : roll < 0.9 ? 'healing' : 'easterEgg'

  return {
    kind,
    text: pickOne(feedbacks[kind]),
  }
}

export function summarizeEmotion(content: string, category: string) {
  const trimmed = content.replace(/\s+/g, ' ').trim()
  const shortContent = trimmed.length > 22 ? `${trimmed.slice(0, 22)}…` : trimmed
  const categorySummaries: Record<string, string> = {
    工作: `你把“${shortContent}”从工位旁边冲走了，今天的你不是需求回收站。`,
    感情: `你把“${shortContent}”交给了下水道，心里的位置先还给自己。`,
    瞎焦虑: `你把脑内循环的“${shortContent}”按下暂停键，未来先别插队。`,
    就是烦: `你把那股“${shortContent}”的烦劲冲走了，空气终于不堵了。`,
    社交电量低: `你把“${shortContent}”带来的社交耗电清空了，低电量也值得被保护。`,
    其他: `你把“${shortContent}”这团不开心冲走了，心里空出了一点晴天。`,
  }

  return categorySummaries[category] ?? categorySummaries.其他
}

export function createTipsCard(content: string, category: string, feedback: Feedback): TipsCard {
  const roll = Math.random()
  const fallbackIllustration = pickOne(localIllustrationPool)

  if (roll < 0.34) {
    const options = localQuotePool[category] ?? localQuotePool.其他

    return {
      kind: 'quote',
      title: '今日马桶君金句',
      body: pickOne(options),
      accent: feedback.text,
      imageUrl: fallbackIllustration.imageUrl,
      imageAlt: fallbackIllustration.imageAlt,
    fallbackImageUrl: fallbackIllustration.fallbackImageUrl,
    }
  }

  if (roll < 0.67) {
    const illustration = pickOne(localIllustrationPool)

    return {
      kind: 'illustration',
      title: illustration.title,
      body: illustration.body,
      accent: illustration.accent,
      imageUrl: illustration.imageUrl,
      imageAlt: illustration.imageAlt,
      fallbackImageUrl: illustration.fallbackImageUrl,
    }
  }

  const shortContent = content.length > 22 ? `${content.slice(0, 22)}…` : content
  const letterTemplate = pickOne(localToiletLetters)

  return {
    kind: 'letter',
    title: '马桶君回信',
    body: letterTemplate.replace('{content}', shortContent),
    accent: '已阅，已冲，别回头。',
    imageUrl: fallbackIllustration.imageUrl,
    imageAlt: fallbackIllustration.imageAlt,
    fallbackImageUrl: fallbackIllustration.fallbackImageUrl,
  }
}
export function generateReceiptMeta(category: string, flushCount: number): ReceiptMeta {
  const pressure = Math.min(99, 58 + flushCount * 4 + Math.floor(Math.random() * 10))
  const rarityRoll = Math.random()
  const rarity: ReceiptRarity = flushCount >= maxFlushCount || rarityRoll > 0.92 ? 'hidden' : rarityRoll > 0.68 ? 'shiny' : 'normal'
  const levelByRarity: Record<ReceiptRarity, string[]> = {
    normal: ['轻松一点点', '下水道已接单', '坏情绪已离线'],
    shiny: ['今日心情已清仓', '马桶君漂亮一冲', '水压优秀毕业'],
    hidden: ['马桶君封神一冲', '宇宙级情绪清空', '下水道传说回执'],
  }
  const serialSeed = `${Date.now().toString(36)}${Math.floor(Math.random() * 999).toString(36)}`.toUpperCase()
  const shareHints = [
    '截图发给今天的自己，证明它已经被冲走了。',
    '这张回执建议保存：下次内耗时拿出来镇压一下。',
    `今日${category}类不开心已归档，允许你从现在开始轻一点。`,
  ]

  return {
    level: pickOne(levelByRarity[rarity]),
    pressure,
    serial: `FU-${serialSeed.slice(-6)}`,
    rarity,
    shareHint: pickOne(shareHints),
  }
}






