import type { Metadata } from 'next';
import type { WorkItem } from '@/types';
import { workData } from '@/data/career';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: '경력사항',
  description:
    '개발자 김혜진의 경력사항입니다. 대기업 프로젝트 상주, 다온더케어, 프리랜서, 올수, 컨택트에서의 풀스택·프론트엔드 실무 경험과 프로젝트 이력을 확인해보세요.',
  openGraph: {
    title: '경력사항 | 풀스택 개발자 김혜진',
    description: '풀스택 개발자 김혜진의 경력과 프로젝트 실무 경험',
  },
};

const tints = ['bg-paper-100', 'bg-paper-100', 'bg-paper-100', 'bg-paper-100'];

export default function Career() {
  return (
    <section className="section !pt-10 lg:!pt-14 relative" aria-labelledby="career-title">
      {/* 키노트풍 배경 블롭 */}
      <div
        className="blob -top-16 -left-36 w-[360px] h-[360px] bg-gradient-to-br from-[#DFF5E9] to-[#DDEBFF]"
        aria-hidden="true"
      />

      {/* Header */}
      <header className="mb-12">
        <p className="eyebrow mb-3">Experience</p>
        <h1
          id="career-title"
          className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-4"
        >
          Career<span className="text-accent">.</span>
        </h1>
        <p className="text-ink-soft text-lg max-w-xl">
          개발자로서의 경력과 성장 과정입니다.
        </p>
      </header>

      {/* Work - 알림 스택 스타일 */}
      <div className="space-y-5 max-w-3xl">
        {workData.map((item: WorkItem, idx: number) => (
          <Reveal key={idx} delay={idx * 80}>
          <article className="card !p-6 md:!p-7">
            <div className="flex items-start gap-4">
              {/* 앱 아이콘 */}
              <span
                className={`shrink-0 flex items-center justify-center w-12 h-12 rounded-[14px] ${tints[idx % tints.length]} border border-black/[0.05] text-lg font-bold`}
                aria-hidden="true"
              >
                {item.company.slice(0, 1)}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <h2 className="text-lg md:text-xl font-bold text-ink">
                    {item.company}
                  </h2>
                  <span className="flex items-center gap-2.5">
                    <span className="text-tiny font-medium text-muted bg-paper rounded-full px-2.5 py-1 border border-black/[0.05]">
                      {item.period}
                    </span>
                    {/* iOS 토글 - 재직 여부 */}
                    <span
                      className={`ios-toggle ${item.period.includes('현재') ? 'on' : 'off'}`}
                      role="img"
                      aria-label={item.period.includes('현재') ? '재직 중' : '퇴사'}
                      title={item.period.includes('현재') ? '재직 중' : '근무 종료'}
                    />
                  </span>
                </div>
                <p className="mt-3 text-sm md:text-[15px] text-ink-soft leading-[1.8]">
                  {item.desc}
                </p>
                {item.tags && (
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {item.tags.map((tag: string) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
