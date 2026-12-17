import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// 환경변수가 없으면 client 는 null 입니다. 이 경우 API 함수가 "설정 누락" 오류를 던져
// 화면의 ErrorState 에서 이유를 알려 줍니다. (배포 환경변수 누락을 바로 알아채기 위함)
export const isConfigured = Boolean(url && anonKey);
export const supabase = isConfigured ? createClient(url, anonKey) : null;

export function requireClient() {
  if (!supabase) {
    throw new Error('Supabase 환경변수(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)가 설정되지 않았습니다.');
  }
  return supabase;
}
