import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Check,
  CreditCard,
  MessageCircle,
  QrCode,
} from 'lucide-react';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: '보험설계사 소개 페이지 + 명함 제작',
  description:
    '명함의 QR코드를 찍으면 열리는 설계사 소개 페이지와 명함을 함께 만들어 드립니다.',
  openGraph: {
    title: '보험설계사 소개 페이지 + 명함 제작 | 김혜진',
    description:
      '명함의 QR코드를 찍으면 열리는 설계사 소개 페이지와 명함을 함께 만들어 드립니다.',
    images: [
      {
        url: '/images/package/insurance-og.png',
        width: 1200,
        height: 630,
        alt: '보험설계사 소개 페이지 + 명함 제작',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '보험설계사 소개 페이지 + 명함 제작 | 김혜진',
    description:
      '명함의 QR코드를 찍으면 열리는 설계사 소개 페이지와 명함을 함께 만들어 드립니다.',
    images: ['/images/package/insurance-og.png'],
  },
};

const howItWorks = [
  {
    icon: CreditCard,
    title: '명함을 건넵니다',
    description: '명함에 QR코드가 들어갑니다.',
  },
  {
    icon: QrCode,
    title: '고객이 QR코드를 찍습니다',
    description: '휴대폰 카메라로 비추면 소개 페이지가 바로 열립니다.',
  },
  {
    icon: MessageCircle,
    title: '보고 바로 연락합니다',
    description: '버튼 하나로 카카오톡이나 전화가 연결됩니다.',
  },
];

const included = [
  {
    title: '설계사님 소개 페이지',
    description:
      '인사말, 경력, 상담 사례, 연락처가 한 화면에 이어집니다. 위에서 아래로 넘기면서 읽는 방식입니다.',
  },
  {
    title: '휴대폰에 맞춘 화면',
    description:
      '고객 대부분이 휴대폰으로 보기 때문에 휴대폰 화면을 먼저 맞춥니다. 컴퓨터에서도 잘 보입니다.',
  },
  {
    title: '카카오톡 · 전화 버튼',
    description: '번호를 저장하지 않아도 누르면 바로 연결됩니다.',
  },
  {
    title: '문의 남기기',
    description: '고객이 이름과 연락처를 적어 보내면 설계사님 메일로 도착합니다.',
  },
  {
    title: '명함 디자인과 인쇄 1회',
    description:
      '소개 페이지와 같은 분위기로 앞뒷면을 디자인하고, QR코드를 넣어 인쇄해 보내 드립니다.',
  },
  {
    title: '네이버 · 구글 등록',
    description: '설계사님 이름으로 검색했을 때 페이지가 나올 수 있게 등록해 둡니다.',
  },
  {
    title: '수정 두 번과 오픈 후 2주 무료 수정',
    description: '완성 전에 두 번, 오픈하고 2주 동안은 무료로 고쳐 드립니다.',
  },
];

const toPrepare = [
  '프로필 사진 1장',
  '경력과 소개하고 싶은 상담 사례',
  '전화번호와 카카오톡 채널 주소',
];

const steps = [
  {
    title: '자료를 보내 주십니다',
    description: '카카오톡으로 편하게 보내 주시면 됩니다.',
  },
  {
    title: '완성 전에 먼저 보여 드립니다',
    description:
      '마음에 안 드는 색이나 사진, 글은 말씀해 주세요. 두 번까지 무료로 바꿔 드립니다.',
  },
  {
    title: '페이지를 열고 명함을 보내 드립니다',
    description: '자료를 받은 날부터 1~2주면 끝납니다.',
  },
];

const faqs = [
  {
    question: '컴퓨터를 잘 몰라도 되나요?',
    answer:
      '됩니다. 사진과 내용만 카카오톡으로 보내 주시면 나머지는 제가 합니다. 완성본도 휴대폰으로 확인하시면 됩니다.',
  },
  {
    question: '매달 내는 돈이 있나요?',
    answer:
      '없습니다. 원하는 인터넷 주소를 따로 쓰고 싶으실 때만 1년에 1~3만 원 정도 듭니다.',
  },
  {
    question: '나중에 내용을 바꾸고 싶으면요?',
    answer:
      '오픈 후 2주 동안은 무료로 고쳐 드립니다. 그 뒤에는 바꿀 내용을 알려 주시면 분량을 보고 비용을 말씀드립니다.',
  },
  {
    question: '가격에 들어 있지 않은 것은 무엇인가요?',
    answer:
      '예시와 다른 구성으로 새로 디자인하는 일, 검색 결과 맨 위에 올리는 일, 블로그나 인스타그램 운영, 보험 상품 설명 문구와 광고 심의는 들어 있지 않습니다. 명함을 더 인쇄하실 때는 인쇄소 가격 그대로 받습니다.',
  },
];

export default function InsurancePackagePage() {
  return (
    <div className="relative">
      <div
        className="blob -top-16 -right-36 w-[360px] h-[360px] bg-gradient-to-br from-[#DDEBFF] to-[#E5E1FA]"
        aria-hidden="true"
      />

      {/* 소개 */}
      <section className="section !pt-10 lg:!pt-14 !pb-12" aria-labelledby="package-title">
        <p className="eyebrow mb-3">설계사 소개 패키지</p>
        <h1
          id="package-title"
          className="text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] mb-5"
        >
          명함을 건네면
          <br />
          소개가 끝나도록<span className="text-accent">.</span>
        </h1>
        <p className="text-ink-soft text-lg max-w-xl leading-relaxed mb-8">
          명함에 있는 QR코드를 휴대폰으로 찍으면 설계사님 소개 페이지가 열립니다.
          <br />이 소개 페이지와 명함을 한 번에 만들어 드립니다.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/contact" className="btn btn-primary">
            <span>문의하기</span>
            <ArrowUpRight size={15} />
          </Link>
          <a href="#price" className="btn btn-outline">
            가격 보기
          </a>
        </div>
      </section>

      {/* 실제 화면 */}
      <section className="pb-16 lg:pb-24" aria-label="실제로 만든 화면">
        <Reveal>
          {/* 휴대폰에서는 휴대폰 화면을 크게 */}
          <div className="md:hidden mx-auto w-[260px] rounded-[34px] border-[8px] border-ink bg-white shadow-window overflow-hidden">
            <Image
              src="/images/package/insurance-site-mobile.png"
              alt="휴대폰에서 본 보험설계사 소개 페이지"
              width={378}
              height={800}
              className="w-full h-auto"
              priority
            />
          </div>

          {/* 컴퓨터에서는 큰 화면과 휴대폰 화면을 함께 */}
          <div className="relative hidden md:block">
            <div className="mac-window">
              <div className="mac-titlebar">
                <span className="mac-dot bg-ios-red" />
                <span className="mac-dot bg-ios-yellow" />
                <span className="mac-dot bg-ios-green" />
                <span className="mac-title">실제로 운영 중인 설계사 소개 페이지</span>
              </div>
              <Image
                src="/images/package/insurance-site-desktop.png"
                alt="컴퓨터에서 본 보험설계사 소개 페이지"
                width={1600}
                height={913}
                className="w-full h-auto"
                priority
              />
            </div>
            <div className="absolute -bottom-10 right-8 w-[168px] rounded-[26px] border-[6px] border-ink bg-white shadow-window overflow-hidden">
              <Image
                src="/images/package/insurance-site-mobile.png"
                alt="휴대폰에서 본 보험설계사 소개 페이지"
                width={378}
                height={800}
                className="w-full h-auto"
              />
            </div>
          </div>
        </Reveal>
        <p className="mt-5 md:mt-14 text-sm text-muted text-center md:text-left">
          직접 눌러 보실 수 있습니다.{' '}
          <a
            href="https://jagang.jinproject.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent font-medium link-underline"
          >
            실제 페이지 열기
          </a>
        </p>
      </section>

      {/* 쓰이는 모습 */}
      <section className="pb-16 lg:pb-24" aria-labelledby="how-title">
        <p className="eyebrow mb-3">이렇게 쓰입니다</p>
        <h2 id="how-title" className="text-2xl lg:text-3xl font-bold mb-8">
          고객이 하는 일은 QR코드를 찍는 것뿐입니다
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {howItWorks.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 80}>
              <div className="card h-full">
                <div className="flex items-center gap-3 mb-4">
                  <span className="ios-icon bg-accent">
                    <Icon size={16} />
                  </span>
                  <span className="text-tiny font-semibold text-muted">
                    {index + 1}단계
                  </span>
                </div>
                <h3 className="text-base font-semibold mb-2">{title}</h3>
                <p className="text-sm text-ink-soft leading-relaxed">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 명함 예시 */}
      <section className="pb-16 lg:pb-24" aria-labelledby="card-title">
        <p className="eyebrow mb-3">명함</p>
        <h2 id="card-title" className="text-2xl lg:text-3xl font-bold mb-8">
          명함은 이렇게 나옵니다
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <Image
              src="/images/package/insurance-namecard-front-full.png"
              alt="보험설계사 명함 앞면"
              width={769}
              height={427}
              className="w-full h-auto rounded-xl border border-black/[0.08] shadow-widget"
            />
          </Reveal>
          <Reveal delay={80}>
            <Image
              src="/images/package/insurance-namecard-back.png"
              alt="보험설계사 명함 뒷면"
              width={769}
              height={427}
              className="w-full h-auto rounded-xl border border-black/[0.08] shadow-widget"
            />
          </Reveal>
        </div>
        <p className="mt-4 text-sm text-muted">
          실제로 인쇄한 명함입니다.
        </p>
      </section>

      {/* 가격과 포함 내용 */}
      <section id="price" className="pb-16 lg:pb-24 scroll-mt-24" aria-labelledby="price-title">
        <p className="eyebrow mb-3">가격</p>
        <h2 id="price-title" className="text-2xl lg:text-3xl font-bold mb-8">
          소개 페이지와 명함을 합친 가격입니다
        </h2>
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2 flex flex-col">
            <p className="text-tiny font-semibold text-muted tracking-[0.1em] px-4 mb-2">
              소개 페이지 + 명함
            </p>
            <div className="card flex flex-col flex-1">
              <p className="text-lg text-muted line-through decoration-2">121만 원</p>
              <p className="text-4xl lg:text-5xl font-extrabold tracking-tight">
                99<span className="text-2xl font-bold">만 원</span>
              </p>
              <p className="text-sm text-muted mt-2 mb-6">소개 할인가 · 부가세 포함</p>

              <dl className="space-y-2.5 text-sm pb-5 mb-5 border-b border-black/[0.06]">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-soft">소개 페이지 제작</dt>
                  <dd className="font-medium">100만 원</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-soft">명함 디자인과 인쇄 1회</dt>
                  <dd className="font-medium">10만 원</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-accent font-medium">소개 할인</dt>
                  <dd className="font-medium text-accent">-20만 원</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-soft">부가세</dt>
                  <dd className="font-medium">9만 원</dd>
                </div>
              </dl>

              <dl className="space-y-4 text-sm mb-6">
                <div>
                  <dt className="font-semibold text-ink">결제</dt>
                  <dd className="text-ink-soft leading-relaxed mt-0.5">
                    시작할 때 절반, 완성된 뒤에 나머지 절반을 받습니다.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">기간</dt>
                  <dd className="text-ink-soft leading-relaxed mt-0.5">
                    자료를 받은 날부터 1~2주면 끝납니다.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">증빙</dt>
                  <dd className="text-ink-soft leading-relaxed mt-0.5">
                    세금계산서나 현금영수증을 발행해 드립니다.
                  </dd>
                </div>
              </dl>

              <Link href="/contact" className="btn btn-primary mt-auto">
                <span>문의하기</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-tiny font-semibold text-muted tracking-[0.1em] px-4 mb-2">
              이 가격에 들어 있는 것
            </p>
            <div className="ios-list">
              {included.map((item) => (
                <div key={item.title} className="ios-list-row !items-start">
                  <span className="ios-icon bg-ios-green">
                    <Check size={16} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{item.title}</span>
                    <span className="block text-sm text-ink-soft leading-relaxed mt-0.5">
                      {item.description}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 준비물과 진행 순서 */}
      <section className="pb-16 lg:pb-24 grid gap-10 lg:gap-6 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-3">준비물</p>
          <h2 className="text-2xl lg:text-3xl font-bold mb-6">
            이것만 보내 주시면 됩니다
          </h2>
          <div className="ios-list">
            {toPrepare.map((item) => (
              <div key={item} className="ios-list-row">
                <span className="ios-icon bg-ios-green">
                  <Check size={16} />
                </span>
                <span className="text-sm text-ink leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow mb-3">진행 순서</p>
          <h2 className="text-2xl lg:text-3xl font-bold mb-6">세 단계면 끝납니다</h2>
          <ol className="ios-list">
            {steps.map((step, index) => (
              <li key={step.title} className="ios-list-row !items-start">
                <span className="ios-icon bg-accent text-sm font-bold">{index + 1}</span>
                <span>
                  <span className="block text-sm font-semibold text-ink">{step.title}</span>
                  <span className="block text-sm text-ink-soft leading-relaxed mt-0.5">
                    {step.description}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 자주 묻는 질문 */}
      <section className="pb-6" aria-labelledby="faq-title">
        <p className="eyebrow mb-3">자주 묻는 질문</p>
        <h2 id="faq-title" className="text-2xl lg:text-3xl font-bold mb-8">
          미리 답해 드립니다
        </h2>
        <div className="ios-list">
          {faqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="ios-list-row list-none justify-between [&::-webkit-details-marker]:hidden">
                <span className="text-sm font-semibold text-ink">{faq.question}</span>
                <span className="text-muted text-lg leading-none transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="px-4 pb-4 text-sm text-ink-soft leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
