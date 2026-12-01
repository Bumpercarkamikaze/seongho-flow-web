import { useEffect } from 'react'
import { Hero } from '../sections/Hero'
import { Problem } from '../sections/Problem'
import { Solutions } from '../sections/Solutions'
import { Impact } from '../sections/Impact'
import { DEFAULT_TITLE } from './titles'

/** 홈: 첫 화면 → 문제 → 세 가지 개선안 개요(상세 링크) → 통합 기대 효과 */
export function Home() {
  useEffect(() => {
    document.title = DEFAULT_TITLE
  }, [])

  return (
    <>
      <Hero />
      <Problem />
      <Solutions />
      <Impact />
    </>
  )
}
