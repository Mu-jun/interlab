/**
 * 구글 드라이브 공유 URL에서 파일 ID를 추출합니다.
 * 지원 형식:
 * - https://google.com
 * - https://google.com
 * - https://google.com
 */
function extractDriveFileId(url: string) {
  if (typeof url !== 'string') return null;

  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)|[?&]id=([a-zA-Z0-9_-]+)/);
  return match ? match[1] || match[2] : null;
}

/**
 * 구글 드라이브 URL을 <img> src용 썸네일 URL로 변환합니다.
 */
export function toDriveImageUrl(url: string) {
  const fileId = extractDriveFileId(url);
  if (!fileId) return '';

  return `https://lh3.googleusercontent.com/d/${fileId}`;
}
