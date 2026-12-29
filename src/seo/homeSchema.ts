import type { Lang } from '../i18n/content'
import { HOME_SEO, SITE_ORIGIN, organizationNode } from './siteSeo'
export function homeCanonical(lang: Lang) { return lang === 'es' ? SITE_ORIGIN+'/' : SITE_ORIGIN+'/en/' }
export function homeOgImage(lang: Lang) { return `${SITE_ORIGIN}/media/local-ai/community-${lang}.png` }
export function buildHomeGraph(lang: Lang) {
  const canonical=homeCanonical(lang), seo=HOME_SEO[lang]
  return {'@context':'https://schema.org','@graph':[
    {...organizationNode(),description:seo.description,image:homeOgImage(lang)},
    {'@type':'WebSite','@id':SITE_ORIGIN+'/#website',name:'Archic',url:SITE_ORIGIN+'/',inLanguage:['es','en'],publisher:{'@id':SITE_ORIGIN+'/#organization'}},
    {'@type':'WebPage','@id':canonical+'#webpage',name:seo.title,url:canonical,description:seo.description,inLanguage:lang,isPartOf:{'@id':SITE_ORIGIN+'/#website'},primaryImageOfPage:{'@type':'ImageObject',url:homeOgImage(lang),width:1200,height:630}}
  ]}
}
