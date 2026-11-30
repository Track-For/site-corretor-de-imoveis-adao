// Container do cliente (Dourado Imóveis). A variável de ambiente pode sobrescrever.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-NFKZHRJH";

export const CONSENT_STORAGE_KEY = "cookie-consent-v1";

// Consent Mode v2: tudo negado por padrão até o visitante aceitar (LGPD).
// Se ele já escolheu antes, a escolha é aplicada antes do GTM carregar.
const consentDefault = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  analytics_storage: 'denied', functionality_storage: 'granted', security_storage: 'granted',
  wait_for_update: 500
});
gtag('set', 'ads_data_redaction', true);
gtag('set', 'url_passthrough', true);
try {
  var c = localStorage.getItem('${CONSENT_STORAGE_KEY}');
  if (c === 'granted') {
    gtag('consent', 'update', {
      ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted'
    });
  }
} catch (e) {}
`;

const gtmLoader = (id: string) => `
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${id}');
`;

export function GoogleTagManagerHead() {
  if (!GTM_ID) return null;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: consentDefault }} />
      <script dangerouslySetInnerHTML={{ __html: gtmLoader(GTM_ID) }} />
    </>
  );
}

export function GoogleTagManagerNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}

export const isTrackingEnabled = Boolean(GTM_ID);
