import hljs from "highlight.js/lib/core";
import python from "highlight.js/lib/languages/python";

hljs.registerLanguage("python", python);

/**
 * Menyorot kode Python dengan highlight.js.
 *
 * Hasilnya berupa HTML aman (sudah di-escape oleh highlight.js) dengan kelas
 * `hljs-*` yang diwarnai oleh tema One Dark Pro di `app/globals.css`.
 */
export function highlightPython(code: string): string {
  return hljs.highlight(code, {
    language: "python",
    ignoreIllegals: true,
  }).value;
}
