export function problemJson({ status = 400, title = 'Bad Request', detail = '', type = 'about:blank', instance } = {}) {
  return { type, title, status, detail, ...(instance ? { instance } : {}) };
}
