import { Cite } from '@citation-js/core';
import '@citation-js/plugin-bibtex';
import raw from '../data/papers.bib?raw';

type Author = {family?:string; given?:string; literal?:string};
type RecordData = {id:string; title:string; author?:Author[]; issued?:{'date-parts'?:number[][]}; 'container-title'?:string; DOI?:string; URL?:string};
export type Extra = {summary?:string; image?:string; thumbnail?:string; imageAlt?:string; provisional?:boolean; selected?:boolean; code?:string; demo?:string; pdf?:string; venue?:string; project?:string};
import { extras } from '../data/extras';
const data = raw.replace(/^\s*%.*$/gm,'').trim();
const refs = data ? new Cite(data).data as RecordData[] : [];
export const papers = refs.map(item=>{
  const extra:Extra = extras[item.id] || {};
  const slug = item.id.toLowerCase().replace(/[^a-z0-9_-]+/g,'-');
  const authors = (item.author||[]).map(a=>a.literal || [a.given,a.family].filter(Boolean).join(' '));
  const year = item.issued?.['date-parts']?.[0]?.[0] || 0;
  const links = [['Paper',extra.pdf||item.URL||(item.DOI?'https://doi.org/'+item.DOI:'')],['Code',extra.code],['Demo',extra.demo],['Project',extra.project]].filter((x):x is [string,string]=>Boolean(x[1]));
  return {...extra,slug,authors,year,links,title:item.title,venue:extra.venue||item['container-title'],bib:new Cite(item).format('bibtex') as string};
}).sort((a,b)=>b.year-a.year);
if(new Set(papers.map(p=>p.slug)).size!==papers.length) throw Error('Use unique BibTeX keys for publication URLs');
export type Paper = typeof papers[number];
