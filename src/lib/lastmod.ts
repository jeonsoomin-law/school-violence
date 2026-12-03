/**
 * 글 페이지에 쓰는 "최종 수정일".
 *
 * 사이트맵과 같은 날짜표(scripts/content-lastmod.mjs — 그 글이 마지막으로 저장된 시각)를 씁니다.
 * 칼럼·해결사례·업무분야가 모두 이 값을 쓰므로 글을 저장하면 따로 입력하지 않아도 함께 바뀝니다.
 */
import { contentLastmod } from '../../scripts/content-lastmod.mjs';

const lastmodByPath = contentLastmod();

/**
 * @param path 페이지 주소. 예: /case/foo/
 * @param published 발행일. 수정일이 발행일보다 앞서지 않게 맞춥니다.
 *   (발행일은 한국시간 오전 9시로 저장되므로, 당일 새벽에 올린 글은 저장 시각이 더 이릅니다)
 */
export function modifiedDate(path: string, published?: Date): Date | undefined {
  const iso = lastmodByPath.get(path);
  if (!iso) return published;
  const modified = new Date(iso);
  return published && modified < published ? published : modified;
}

/** 배포 서버는 UTC 라서 한국시간을 명시하지 않으면 아침에 저장한 글이 전날로 표시됩니다. */
const koreanDate = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

/** 예: 2026년 11월 30일 */
export const formatKoreanDate = (date: Date) => koreanDate.format(date);
