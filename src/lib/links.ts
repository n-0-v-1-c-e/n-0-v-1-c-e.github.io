import {profile} from '../data/profile';
export function href(path: string) {
  if (/^(https?:|mailto:|#)/i.test(path)) return path;
  return import.meta.env.BASE_URL.replace(/\/?$/, '/') + path.replace(/^\//,'');
}
export const contacts = [
  ['Scholar',profile.scholar], ['GitHub',profile.github], ['CV',profile.cv]
].filter(([,url])=>url);
