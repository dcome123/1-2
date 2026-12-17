import { requireClient } from './supabase';

// 모든 함수는 { data, error } 를 받아 error 가 있으면 throw 합니다.
// 호출하는 쪽(훅, 페이지)은 try/catch 한 곳에서 실패를 처리합니다.
function unwrap({ data, error }) {
  if (error) {
    throw new Error(error.message || '요청에 실패했습니다.');
  }
  return data;
}

export async function listLogs() {
  const client = requireClient();
  return unwrap(await client.from('logs').select('*').order('created_at', { ascending: false }));
}

export async function getLog(id) {
  const client = requireClient();
  // 없는 id 면 data 가 null 로 돌아옵니다. (에러가 아니라 "없음")
  return unwrap(await client.from('logs').select('*').eq('id', id).maybeSingle());
}

export async function createLog({ title, content, category }) {
  const client = requireClient();
  return unwrap(await client.from('logs').insert({ title, content, category }).select().single());
}

export async function updateLog(id, { title, content, category }) {
  const client = requireClient();
  return unwrap(await client.from('logs').update({ title, content, category }).eq('id', id).select().single());
}

export async function deleteLog(id) {
  const client = requireClient();
  const rows = unwrap(await client.from('logs').delete().eq('id', id).select());
  // RLS 때문에 지울 권한이 없으면 에러 없이 0건이 삭제됩니다. 사용자에게는 실패로 알려야 합니다.
  if (!rows || rows.length === 0) {
    throw new Error('삭제할 수 없습니다. 본인이 쓴 일지인지 확인해 주세요.');
  }
  return rows;
}
