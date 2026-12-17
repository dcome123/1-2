import { useState } from 'react';
import { CATEGORIES } from '../lib/constants';
import { validateLog } from '../lib/validate';
import Alert from './Alert';
import Button from './Button';
import CategoryBadge from './CategoryBadge';
import Card from './Card';
import SelectField from './SelectField';
import TextArea from './TextArea';
import TextField from './TextField';

const EMPTY = { title: '', content: '', category: '' };

// 등록/수정에서 같이 쓰는 폼.
// - values: 입력값 상태(controlled input)  - errors: 필드별 오류  - submitting/submitError: 부모(페이지)가 내려 주는 제출 상태
export default function LogForm({
  initialValues = EMPTY,
  onSubmit,
  submitLabel = '저장',
  submitting = false,
  submitError = ''
}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [triedSubmit, setTriedSubmit] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    // 한 번 제출을 시도한 뒤에는 고치는 즉시 오류 문구가 사라지도록 다시 검증합니다.
    if (triedSubmit) setErrors(validateLog(next));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setTriedSubmit(true);
    const nextErrors = validateLog(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return; // 검증 실패 시 요청을 보내지 않습니다.
    onSubmit({
      title: values.title.trim(),
      content: values.content.trim(),
      category: values.category
    });
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form className="form-layout" onSubmit={handleSubmit} noValidate>
      <div className="form-main">
        {(submitError || (triedSubmit && hasErrors)) && (
          <Alert type="error">
            {submitError || '입력 내용을 다시 확인해 주세요.'}
          </Alert>
        )}

        <TextField
          label="제목"
          name="title"
          value={values.title}
          onChange={handleChange}
          error={errors.title}
          hint={`${values.title.length} / 100`}
          placeholder="오늘 배운 것을 한 줄로"
          disabled={submitting}
        />
        <SelectField
          label="분류"
          name="category"
          value={values.category}
          onChange={handleChange}
          error={errors.category}
          options={CATEGORIES}
          placeholder="분류 선택"
          disabled={submitting}
        />
        <TextArea
          label="내용"
          name="content"
          value={values.content}
          onChange={handleChange}
          error={errors.content}
          hint={`${values.content.length}자`}
          placeholder="무엇을 배웠고, 무엇이 어려웠나요?"
          disabled={submitting}
        />

        <div className="form-actions">
          <Button type="submit" loading={submitting}>
            {submitting ? '저장하는 중...' : submitLabel}
          </Button>
        </div>
      </div>

      {/* 입력값(state)이 바뀌면 바로 미리보기가 바뀝니다. */}
      <aside className="form-preview" aria-label="미리보기">
        <p className="muted form-preview__label">미리보기</p>
        <Card>
          <CategoryBadge category={values.category} />
          <h3 className="log-card__title">{values.title || '제목이 여기에 보입니다'}</h3>
          <p className="preview-content">{values.content || '내용이 여기에 보입니다.'}</p>
        </Card>
      </aside>
    </form>
  );
}
