/** @file microCMSのリッチテキスト（HTML）を画面に埋め込む前のサニタイズ。 */
import sanitize from 'sanitize-html'

/**
 * 導入文に使うタグ（段落・改行・リンク）と、リンクの属性だけを残し、ほかは取り除く。リンクの
 * 「新しいタブで開く」指定（`target`・`rel`）は残す。
 *
 * @param html microCMSから届いたHTML。
 * @returns サニタイズ済みのHTML。
 */
export function sanitizeHtml(html: string): string {
  return sanitize(html, {
    allowedTags: ['p', 'br', 'a'],
    allowedAttributes: { a: ['href', 'target', 'rel'] },
  })
}
