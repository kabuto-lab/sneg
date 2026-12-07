import { cache } from 'react';
import { headers } from 'next/headers';
import type { Metadata } from 'next';

type Fields = { title?:string; description?:string; h1?:string; keywords?:string; canonical?:string; ogTitle?:string; ogDescription?:string; ogImage?:string; indexable?:boolean; robotsFollow?:boolean; path?:string; slug?:string };
type Pack = { tenant:string; domain?:string; homeConfigured?:boolean; home:Fields; pages:Fields[]; girls:Fields[]; posts:Fields[]; salonDefaults?:{defaultOg?:string} };
const api = () => (process.env.API_INTERNAL_URL || 'http://127.0.0.1:8091').replace(/\/$/,'');
export const crmPack = cache(async (tenant:string):Promise<Pack|null> => {
  try {
    const response = await fetch(`${api()}/v1/seo/public/pack`,{cache:'no-store',headers:{'X-Tenant-Slug':tenant},signal:AbortSignal.timeout(8000)});
    return response.ok ? await response.json() as Pack : null;
  } catch { return null; }
});
export function crmResourcePath(value:string,tenant:string):string {
  let path:string;
  try { path = new URL(value,'http://route.invalid').pathname; } catch { return '/'; }
  path = path.replace(/^\/(ru|en|zh)(?=\/|$)/,'');
  if (path === `/${tenant}` || path.startsWith(`/${tenant}/`)) path = path.slice(tenant.length+1);
  return path.replace(/\/$/,'') || '/';
}
export async function crmRequestPath(tenant:string):Promise<string> {
  const h = await headers();
  return crmResourcePath(h.get('x-nas-seo-path') || h.get('x-nas-site-editor-path') || '/',tenant);
}
const orderedProfiles = cache(async (tenant:string):Promise<string[]> => {
  try {
    const response = await fetch(`${api()}/v1/public/girls?tenant=${encodeURIComponent(tenant)}`,{cache:'no-store',signal:AbortSignal.timeout(8000)});
    if (!response.ok) return [];
    const json = await response.json();
    return (Array.isArray(json)?json:json.data||[]).map((g:{slug?:string})=>g.slug).filter((s:unknown):s is string=>typeof s==='string' && Boolean(s));
  } catch { return []; }
});
function documentFromPack(pack:Pack,pathname:string,ordered:string[]=[]):Fields|undefined {
  const tenant=pack.tenant;
  if (pathname === '/') return pack.homeConfigured === false ? undefined : pack.home;
  const page = pack.pages.find(row=>crmResourcePath(row.path||'',tenant)===pathname);
  const [section,ref] = pathname.split('/').filter(Boolean);
  let slug = ref;
  if (section==='staff' && /^\d+$/.test(ref||'')) slug=ordered[Number(ref)];
  const dedicated = ['girl','girls','models','staff'].includes(section) ? pack.girls.find(row=>row.slug===slug)
    : ['blog','stati'].includes(section) ? pack.posts.find(row=>row.slug===ref) : undefined;
  return dedicated ? {...dedicated,h1:dedicated.h1 ?? page?.h1} : page;
}
export async function crmDocument(tenant:string,path?:string):Promise<Fields|undefined> {
  const pack=await crmPack(tenant);
  if(!pack)return undefined;
  const pathname=path===undefined?await crmRequestPath(tenant):crmResourcePath(path,tenant);
  const ordered=/^\/staff\/\d+$/.test(pathname)?await orderedProfiles(tenant):[];
  return documentFromPack(pack,pathname,ordered);
}
export async function crmH1(tenant:string):Promise<string|null> {
  const value=(await crmDocument(tenant))?.h1?.trim();
  return value && !/^[-–—]$/.test(value) ? value : null;
}
/** Read on every request: no rebuild or browser-only metadata replacement. */
export async function crmMetadata(tenant:string,base:Metadata={}):Promise<Metadata> {
  const row=await crmDocument(tenant);
  if (!row) return base;
  const text=(value:unknown)=>typeof value==='string' && value.trim() ? value.trim() : undefined;
  const title=text(row.title),description=text(row.description),image=text(row.ogImage);
  const canonical=text(row.canonical);
  const ogTitle=text(row.ogTitle)||title,ogDescription=text(row.ogDescription)||description;
  const robots=typeof base.robots==='object' && base.robots ? base.robots : {};
  return {
    ...base,
    ...(title?{title:typeof base.title==='object' && base.title && 'absolute' in base.title ? {absolute:title} : title}:{}),
    ...(description?{description}:{}),
    ...(text(row.keywords)?{keywords:row.keywords!.split(',').map(s=>s.trim()).filter(Boolean)}:{}),
    ...(canonical?{alternates:{...base.alternates,canonical}}:{}),
    robots:{...robots,index:row.indexable ?? robots.index,follow:row.robotsFollow ?? robots.follow},
    openGraph:{...base.openGraph,...(ogTitle?{title:ogTitle}:{}),...(ogDescription?{description:ogDescription}:{}),...(image?{images:[image]}:{}),...(canonical?{url:canonical}:{})},
    ...(base.twitter?{twitter:{...base.twitter,...(title?{title}:{}),...(description?{description}:{}),...(image?{images:[image]}:{})}}:{}),
  };
}

export type CrmRouteCapability={pattern:string;kind:string;alias:boolean;listed:boolean;params?:Record<string,string>[];locales?:string[];defaultIndexable?:boolean};
/** Publication comes from renderers/resources, never from the existence of an SEO row. */
export async function crmDocuments(tenant:string,routes:CrmRouteCapability[]) {
  const pack=await crmPack(tenant);
  if(!pack)throw new Error('SEO API unavailable');
  const response=await fetch(`${api()}/v1/seo/public/resources`,{cache:'no-store',headers:{'X-Tenant-Slug':tenant},signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw new Error('Published resources unavailable');
  const resources=await response.json() as {profiles:string[]};
  const ordered=routes.some(r=>r.kind==='profile-index')?await orderedProfiles(tenant):[];
  const result=[];
  for(const route of routes.filter(r=>r.listed&&!r.alias)){
    const values=route.kind==='profile'?resources.profiles.map(slug=>({slug}))
      :route.kind==='profile-index'?ordered.map((_,i)=>({id:String(i)})):route.params||[];
    const paths=!route.pattern.includes('[')?[route.pattern]:values.map(value=>{
      let valid=true;
      const path=route.pattern.replace(/\[([^\]]+)\]/g,(_all,key:string)=>{
        const part=(value as Record<string,string>)[key];
        if(!part||/[\s/\\?#%]/.test(part)||part==='.'||part==='..'){valid=false;return '';}
        return encodeURIComponent(part);
      });
      return valid?path:null;
    }).filter((s):s is string=>s!==null);
    for(const path of paths){
      const row=documentFromPack(pack,path,ordered);
      let indexable=row?.indexable??route.defaultIndexable??true;
      if(row?.canonical){
        try{
          const declared=new URL(row.canonical);
          if(crmResourcePath(declared.pathname,tenant)!==path || (pack.home.canonical && declared.origin!==new URL(pack.home.canonical).origin))indexable=false;
        }catch{indexable=false;}
      }
      result.push({path,locales:route.locales||['ru','en','zh'],indexable});
    }
  }
  return result;
}
export async function crmSitemap(tenant:string,routes:CrmRouteCapability[]) {
  const [pack,documents,h]=await Promise.all([crmPack(tenant),crmDocuments(tenant,routes),headers()]);
  const host=process.env.NEXT_PUBLIC_CANONICAL_HOST || h.get('x-forwarded-host') || h.get('host');
  const origin=pack?.home.canonical || (host?`https://${host}`:pack?.domain?`https://${pack.domain}`:undefined);
  if(!origin)throw new Error('No configured public origin');
  return documents.filter(d=>d.indexable).flatMap(d=>d.locales.map(locale=>({url:new URL((locale==='ru'?'':'/'+locale)+(d.path==='/'&&locale!=='ru'?'':d.path),origin).href})));
}
