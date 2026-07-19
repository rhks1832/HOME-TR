import { useState, useMemo } from 'react'
import s from './App.module.css'
import { DAYS, WORKOUTS } from './data.js'

function ExCard({ ex, index }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={s.card}>
      <div className={s.cardTop}>
        <span className={s.cardIndex}>{String(index + 1).padStart(2, '0')}</span>
        <div className={s.cardTitleWrap}>
          <div className={s.cardNameRow}>
            <h3 className={s.cardName}>{ex.name}</h3>
            {ex.badge && <span className={s.cardBadge}>{ex.badge}</span>}
          </div>
          <p className={s.cardEng}>{ex.eng}</p>
        </div>
      </div>

      <div className={s.specRow}>
        <div className={s.specItem}>
          <span className={s.specLabel}>라운드</span>
          <span className={s.specValue}>{ex.rounds}</span>
        </div>
        <div className={s.specItem}>
          <span className={s.specLabel}>동작 시간</span>
          <span className={s.specValue}>{ex.work}</span>
        </div>
        <div className={s.specItem}>
          <span className={s.specLabel}>휴식</span>
          <span className={s.specValue}>{ex.rest}</span>
        </div>
      </div>

      {ex.quietAlt && (
        <div className={s.quietBox}>
          <span className={s.quietLabel}>저소음 대체</span>
          <p className={s.quietText}>{ex.quietAlt}</p>
        </div>
      )}

      <button className={s.tipToggle} onClick={() => setOpen((v) => !v)}>
        {open ? '자세 팁 닫기' : '자세 팁 보기'}
        <span className={s.tipChevron}>{open ? '−' : '+'}</span>
      </button>
      {open && <p className={s.tipBody}>{ex.tip}</p>}
    </div>
  )
}

export default function App() {
  const [dayIdx, setDayIdx] = useState(0)
  const day = DAYS[dayIdx]
  const workout = useMemo(() => WORKOUTS[dayIdx], [dayIdx])

  return (
    <div className={s.root}>
      <header className={s.header}>
        <p className={s.overline}>NO GYM, NO EXCUSE</p>
        <h1 className={s.mainTitle}>하루 30분 최고의 홈트레이닝</h1>
        <p className={s.subline}>준비물 없이, 집에서 30분이면 충분합니다.</p>
      </header>

      <nav className={s.tabBar}>
        {DAYS.map((d, i) => (
          <button
            key={d.short}
            className={`${s.tab} ${i === dayIdx ? s.tabActive : ''}`}
            onClick={() => setDayIdx(i)}
          >
            <span className={s.tabDay}>{d.ko}</span>
            <span className={s.tabTag}>{d.tag}</span>
          </button>
        ))}
      </nav>

      <main className={s.main}>
        <div className={s.wkHeader}>
          <div className={s.wkTitleRow}>
            <div>
              <p className={s.wkSub}>{workout.subtitle}</p>
              <h2 className={s.wkTitle}>{workout.title}</h2>
            </div>
            <span className={s.wkFocus}>{workout.focus}</span>
          </div>
          <p className={s.wkRationale}>{workout.rationale}</p>
        </div>

        <div className={s.timeBreakdown}>
          <div className={s.timeBlock}>
            <span className={s.timeNum}>3분</span>
            <span className={s.timeLabel}>워밍업</span>
          </div>
          <div className={s.timeBlock}>
            <span className={s.timeNum}>24분</span>
            <span className={s.timeLabel}>본 서킷</span>
          </div>
          <div className={s.timeBlock}>
            <span className={s.timeNum}>3분</span>
            <span className={s.timeLabel}>쿨다운</span>
          </div>
        </div>

        <div className={s.list}>
          {workout.list.map((ex, i) => (
            <ExCard key={ex.id} ex={ex} index={i} />
          ))}
        </div>

        <div className={s.note}>
          <p className={s.noteItem}>· 워밍업 3분(제자리 걷기 + 팔다리 돌리기) 후 본 서킷을 시작하세요</p>
          <p className={s.noteItem}>· 준비물 없이 2m × 2m 정도의 공간만 있으면 충분합니다</p>
          <p className={s.noteItem}>· 순서대로 한 바퀴 돌면 1라운드입니다. 라운드 사이에는 1분씩 쉬고 다음 라운드를 시작하세요</p>
          <p className={s.noteItem}>· 마지막 세트 후 가벼운 스트레칭 3분으로 마무리하면 다음날 근육통이 줄어듭니다</p>
        </div>
      </main>

      <footer className={s.footer}>
        <div className={s.footerDivider} />
        <p className={s.footerBrand}>THE LAST SET 올인원 워시 · 7월 런칭 예정</p>
        <span className={s.footerSignature}>The Last Set</span>
      </footer>
    </div>
  )
}
