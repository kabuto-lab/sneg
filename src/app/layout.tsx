import { CrmSeoBoundary } from '@/components/CrmSeoBoundary';
import { crmH1 } from '@/lib/crm-seo';
import { SeoHeadingProvider } from '@/components/tenant-sites/shared/SeoHeading';
import { crmMetadata } from '@/lib/crm-seo';
import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { AgeGate } from "@/components/AgeGate";
import { StaticAnnouncementBar } from "@/components/StaticAnnouncementBar";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "700"],
  style: ["normal", "italic"],
});

const generatedCrmBaseMetadata: Metadata = {
  title: "Снегурочка — новогодний массаж",
  description: "Новогодние праздники со Снегурочками",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${cormorantGaramond.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script
          id="yandex-metrika"
          dangerouslySetInnerHTML={{
            __html: `(function(m,e,t,r,i,k,a){
  m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();
  for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}
  k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=105447770','ym');
ym(105447770,'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:'dataLayer',referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});`,
          }}
        />
        <script
          id="yandex-metrika-goals"
          dangerouslySetInnerHTML={{
            __html: `(function(){
  document.addEventListener('click',function(event){
    var target=event.target;
    if(!(target instanceof Element)) target=target&&target.parentElement;
    var link=target&&target.closest('a[href]');
    if(!link||typeof window.ym!=='function') return;
    var href=link.getAttribute('href')||'';
    var place=link.getAttribute('data-metrika-place')||
      (link.closest('header')?'header':link.closest('footer')?'footer':
      (link.closest('[id]')&&link.closest('[id]').id)||location.pathname);
    if(/^tel:/i.test(href)){
      ym(105447770,'reachGoal','phone_click',{button_location:place});
      return;
    }
    var url;
    try{url=new URL(href,location.href);}catch(_){return;}
    var host=url.hostname.toLowerCase();
    if(host!=='wa.me'&&host!=='api.whatsapp.com'&&!host.endsWith('.whatsapp.com')) return;
    var label=(link.textContent||link.getAttribute('aria-label')||link.getAttribute('title')||'WhatsApp')
      .replace(/\\s+/g,' ').trim().slice(0,120);
    ym(105447770,'reachGoal','whatsapp_click',{
      button_text:label||'WhatsApp',button_location:place,page_path:location.pathname
    });
  },true);
})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col justify-between">
        <StaticAnnouncementBar />
        <noscript><div><img src="https://mc.yandex.ru/watch/105447770" style={{ position: 'absolute', left: '-9999px' }} alt="" /></div></noscript>
        <LanguageProvider>
          <AgeGate />
          <SeoHeadingProvider h1={await crmH1('snegurochki')}>
            <CrmSeoBoundary tenant="snegurochki">{children}</CrmSeoBoundary>
          </SeoHeadingProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

export async function generateMetadata() {
  return crmMetadata("snegurochki", generatedCrmBaseMetadata);
}

export const dynamic = 'force-dynamic';
