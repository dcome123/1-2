import { requireClient } from './supabase';

export async function signInWithEmail(email, password) {
  const { data, error } = await requireClient().auth.signInWithPassword({ email, password });
  if (error) {
    throw new Error(error.message || '로그인에 실패했습니다.');
  }
  return data;
}

export async function signUpWithEmail(email, password) {
  const { data, error } = await requireClient().auth.signUp({ email, password });
  if (error) {
    throw new Error(error.message || '가입에 실패했습니다.');
  }
  return data;
}

export async function signOutUser() {
  const { error } = await requireClient().auth.signOut();
  if (error) {
    throw new Error(error.message || '로그아웃에 실패했습니다.');
  }
}
