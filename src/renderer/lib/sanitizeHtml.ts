import DOMPurify from 'dompurify'

const allowedTags = [
  'a',
  'b',
  'blockquote',
  'br',
  'code',
  'div',
  'em',
  'h1',
  'h2',
  'h3',
  'hr',
  'i',
  'li',
  'ol',
  'p',
  'pre',
  'span',
  'strong',
  'ul'
]

const allowedAttributes = ['href', 'title']

export function sanitizeHtml(rawHtml: string): string {
  const sanitized = DOMPurify.sanitize(rawHtml, {
    ALLOWED_TAGS: allowedTags,
    ALLOWED_ATTR: allowedAttributes,
    ALLOW_DATA_ATTR: false,
    ALLOW_UNKNOWN_PROTOCOLS: false,
    FORBID_TAGS: ['img', 'iframe', 'object', 'embed', 'script', 'style', 'form', 'input'],
    FORBID_ATTR: ['style', 'src', 'srcset'],
    RETURN_TRUSTED_TYPE: false
  })

  const template = document.createElement('template')
  template.innerHTML = sanitized

  for (const link of Array.from(template.content.querySelectorAll('a'))) {
    link.setAttribute('target', '_blank')
    link.setAttribute('rel', 'noreferrer noopener')
  }

  return template.innerHTML
}
