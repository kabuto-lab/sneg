import type { ReactNode } from 'react';
import { crmPack } from '@/lib/crm-seo';
import { ImageSeoProvider } from '@/components/tenant-sites/shared/SeoImageClient';
import { seoImageKey } from '@/lib/seo-image-key';

/** Existing CRM image Alt and NAP/schema fields, read in the initial HTML. */
export async function CrmSeoBoundary({tenant,children}:{tenant:string;children:ReactNode}) {
  const base=(process.env.API_INTERNAL_URL||'http://127.0.0.1:8091').replace(/\/$/,'');
  const read=async (path:string)=>{
    try{const response=await fetch(base+path,{cache:'no-store',headers:{'X-Tenant-Slug':tenant},signal:AbortSignal.timeout(8000)});return response.ok?await response.json():null;}catch{return null;}
  };
  const [pack,photos]=await Promise.all([crmPack(tenant),read('/v1/seo/public/photos')]);
  const map:Record<string,string>=Object.fromEntries((Array.isArray(photos)?photos:[]).map((photo:{file:string;alt:string;decorative?:boolean})=>[seoImageKey(photo.file),photo.decorative?'':photo.alt]));
  const home=pack?.home as {napName?:string}|undefined;
  // No invented organization data when the operator has not configured NAP.
  const schema=home?.napName?.trim()?await read('/v1/seo/public/json-ld'):null;
  const json=schema?JSON.stringify(schema).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029'):null;
  return <ImageSeoProvider map={map}>{json&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:json}}/>}{children}</ImageSeoProvider>;
}
