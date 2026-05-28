import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Quote, RefreshCw, RotateCcw, Share2, Sparkles, Star, Ticket, Trophy } from 'lucide-react'
import { rarityLabels, rarityStyles } from '../lib/feedback'
import type { FlushRecord, TipsCard } from '../lib/types'

type FeedbackReceiptProps = {
  record: FlushRecord
  onReroll: () => void
  onReset: () => void
}

const defaultExternalImageUrl = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80'
const defaultFallbackImageUrl = `${import.meta.env.BASE_URL}assets/receipt/receipt-sea.jpg`
const toiletMascotUrl = `${import.meta.env.BASE_URL}assets/stitch-toilet-mascot.png`

function PhotoBackdrop({ tipsCard }: { tipsCard: TipsCard }) {
  const externalImageUrl = tipsCard.imageUrl ?? defaultExternalImageUrl
  const fallbackImageUrl = tipsCard.fallbackImageUrl ?? defaultFallbackImageUrl
  const [loadedExternalImageUrl, setLoadedExternalImageUrl] = useState<string | null>(null)

  useEffect(() => {
    let isActive = true
    const image = new window.Image()

    setLoadedExternalImageUrl(null)
    image.decoding = 'async'
    image.onload = () => {
      if (isActive) {
        setLoadedExternalImageUrl(externalImageUrl)
      }
    }
    image.onerror = () => {
      if (isActive) {
        setLoadedExternalImageUrl(null)
      }
    }
    image.src = externalImageUrl

    return () => {
      isActive = false
    }
  }, [externalImageUrl])

  return (
    <>
      <img
        src={fallbackImageUrl}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {loadedExternalImageUrl && (
        <img
          src={loadedExternalImageUrl}
          alt={tipsCard.imageAlt ?? tipsCard.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </>
  )
}

function TipsVisual({ tipsCard }: { tipsCard: TipsCard }) {
  if (tipsCard.kind === 'illustration') {
    return (
      <div className="relative min-h-48 overflow-hidden rounded-[2rem] bg-[#dff8ff] shadow-[inset_0_4px_14px_rgba(255,255,255,0.9),0_14px_30px_rgba(14,165,233,0.12)]">
        <PhotoBackdrop tipsCard={tipsCard} />
        <div className="absolute inset-0 bg-gradient-to-t from-white/82 via-white/18 to-transparent" />
        <div className="absolute right-5 top-6 text-4xl text-white drop-shadow">✦</div>
        <div className="relative flex h-full min-h-48 flex-col justify-end p-5">
          <p className="max-w-[15rem] rounded-[1.4rem] bg-white/76 p-3 text-sm font-black leading-6 text-[#315064] shadow-sm ring-1 ring-white/70 backdrop-blur-sm">{tipsCard.body}</p>
        </div>
      </div>
    )
  }

  const Icon = tipsCard.kind === 'quote' ? Quote : Heart

  return (
    <div className="relative min-h-48 overflow-hidden rounded-[2rem] bg-[#fff7ed] p-5 shadow-[inset_0_4px_14px_rgba(255,255,255,0.9),0_12px_28px_rgba(178,33,86,0.08)] ring-1 ring-white/85">
      <PhotoBackdrop tipsCard={tipsCard} />
      <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/72 to-white/34" />
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#ffd9df]/70 blur-xl" />
      <Icon className="relative mb-4 h-8 w-8 text-[#f59e0b]" />
      <p className="relative text-base font-black leading-8 text-[#3d2b48]">{tipsCard.body}</p>
    </div>
  )
}

export function FeedbackReceipt({ record, onReroll, onReset }: FeedbackReceiptProps) {
  return (
    <div className="space-y-5 rounded-[2.25rem] bg-white/60 p-3 text-left shadow-[0_24px_60px_rgba(125,211,252,0.18)] ring-1 ring-white/80 backdrop-blur sm:p-5">
      <motion.div
        initial={{ y: 18, opacity: 0, scale: 0.94, rotate: -1.5 }}
        animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="receipt-shine relative overflow-hidden rounded-[2.6rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(255,250,239,0.96)_45%,rgba(255,226,238,0.96)_100%)] p-4 shadow-[0_30px_80px_rgba(178,33,86,0.18),inset_0_3px_10px_rgba(255,255,255,0.96),inset_0_-16px_32px_rgba(255,185,205,0.22)] ring-1 ring-white/90 sm:p-6"
      >
        <div className="pointer-events-none absolute inset-x-8 top-0 h-3 rounded-b-full bg-white/70" />
        <div className="pointer-events-none absolute -left-8 top-24 h-16 w-16 rounded-full bg-[#fffdf5] shadow-[inset_-4px_0_10px_rgba(178,33,86,0.06)]" />
        <div className="pointer-events-none absolute -right-8 top-24 h-16 w-16 rounded-full bg-[#fffdf5] shadow-[inset_4px_0_10px_rgba(178,33,86,0.06)]" />
        <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#ffd9df]/75 blur-2xl" />
        <div className="absolute -bottom-16 left-6 h-40 w-40 rounded-full bg-[#c9f3ff]/72 blur-2xl" />

        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/86 px-3 py-1.5 text-xs font-black text-[#f59e0b] shadow-sm ring-1 ring-white/85">
            <Ticket className="h-3.5 w-3.5" />
            不开心回收单
          </div>
          <div className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-black shadow-sm ring-1 ${rarityStyles[record.receiptMeta.rarity]}`}>
            <Star className="h-3.5 w-3.5" />
            {rarityLabels[record.receiptMeta.rarity]}
          </div>
        </div>

        <div className="relative mt-5 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#c48b9f]">Emotion Clean Report</p>
            <h3 className="mt-2 text-3xl font-black leading-tight text-[#2d1d35] sm:text-5xl">
              {record.receiptMeta.level}
            </h3>
            <p className="mt-3 text-base font-black leading-7 text-[#5f4a65]">{record.summary}</p>
          </div>
          <motion.div
            initial={{ rotate: 3, scale: 0.95 }}
            animate={{ rotate: [3, -2, 3], scale: [0.98, 1.03, 0.98] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="rounded-[2rem] bg-[radial-gradient(circle_at_35%_20%,#fff_0,#fff2b8_45%,#ffd9df_100%)] p-4 text-center shadow-[0_14px_34px_rgba(255,140,0,0.16),inset_0_3px_8px_rgba(255,255,255,0.92)] ring-1 ring-white/90"
          >
            <Trophy className="mx-auto mb-2 h-8 w-8 text-[#ff8c00]" />
            <p className="text-xs font-black text-[#a37c8f]">水压指数</p>
            <p className="text-4xl font-black text-[#f59e0b]">{record.receiptMeta.pressure}%</p>
          </motion.div>
        </div>

        <div className="relative my-5 border-t border-dashed border-[#e7bdca]" />

        <div className="relative grid grid-cols-2 gap-3 text-xs font-black text-[#8b6b78] sm:grid-cols-3">
          <div className="rounded-2xl bg-white/72 p-3 shadow-sm ring-1 ring-white/82">
            <p className="text-[#c48b9f]">回收编号</p>
            <p className="mt-1 text-[#3d2b48]">{record.receiptMeta.serial}</p>
          </div>
          <div className="rounded-2xl bg-white/72 p-3 shadow-sm ring-1 ring-white/82">
            <p className="text-[#c48b9f]">本次水压</p>
            <p className="mt-1 text-[#3d2b48]">冲水x{record.flushCount}</p>
          </div>
          <div className="col-span-2 rounded-2xl bg-white/72 p-3 shadow-sm ring-1 ring-white/82 sm:col-span-1">
            <p className="text-[#c48b9f]">回收分类</p>
            <p className="mt-1 text-[#3d2b48]">{record.category}</p>
          </div>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-[2.2rem] bg-white/78 p-4 shadow-[0_16px_40px_rgba(178,33,86,0.1),inset_0_3px_10px_rgba(255,255,255,0.9)] ring-1 ring-white/88">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <h3 className="text-lg font-black text-[#3d2b48]">今日回执卡</h3>
              <p className="mt-1 text-xs font-bold leading-5 text-[#9b7d8c]">马桶君已签收，今日限定回执</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#fff2b8] px-3 py-1 text-[11px] font-black text-[#9b6200] shadow-sm ring-1 ring-white/82">
              <Sparkles className="h-3 w-3" />
              今日限定
            </span>
          </div>
          <div className="absolute right-4 top-16 h-20 w-20 opacity-16">
            <img src={toiletMascotUrl} alt="" className="h-full w-full object-contain" />
          </div>
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm font-black text-[#3d2b48]">{record.tipsCard.title}</p>
            <span className="rounded-full bg-[#fff4da] px-3 py-1 text-[11px] font-black text-[#ff8c00]">马桶君签发</span>
          </div>
          <TipsVisual tipsCard={record.tipsCard} />
          <div className="mt-4 rounded-[1.5rem] bg-[#fff7df]/90 p-4 text-sm font-black leading-7 text-[#7d6370] ring-1 ring-white/82">
            {record.tipsCard.accent}
          </div>
        </div>

        <div className="relative mt-4 flex items-start gap-3 rounded-[1.8rem] bg-[#e8fbff]/88 p-4 text-sm font-black leading-6 text-sky-700 shadow-sm ring-1 ring-white/82">
          <Share2 className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{record.receiptMeta.shareHint}</p>
        </div>
      </motion.div>

      <div className="grid gap-3 sm:grid-cols-[1.25fr_0.85fr]">
        <button
          type="button"
          onClick={onReset}
          className="clay-button flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#f59e0b] px-5 py-4 text-base font-black text-white transition hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]"
        >
          <RotateCcw className="h-4 w-4" />
          再冲一次
        </button>
        <button
          type="button"
          onClick={onReroll}
          className="flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-white/82 px-5 py-4 text-sm font-black text-[#d97706] shadow-sm ring-1 ring-white/82 transition hover:bg-amber-50 active:scale-[0.98]"
        >
          <RefreshCw className="h-4 w-4" />
          再抽一张回执
        </button>
      </div>
    </div>
  )
}
