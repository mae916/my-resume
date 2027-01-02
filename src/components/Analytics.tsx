import Script from 'next/script';

// Google 태그 ID. 애널리틱스 속성 portfolio-jinproject의 웹 스트림(profile.jinproject.xyz)용.
// 비어 있으면 분석 스크립트를 불러오지 않는다.
const GOOGLE_TAG_ID = 'GTM-53FFRNG7';

export default function Analytics() {
  if (!GOOGLE_TAG_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
    </>
  );
}
