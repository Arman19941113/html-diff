import { describe, expect, it } from 'vitest'
import HtmlDiff from '../src'

const mark = (type: 'create' | 'delete', text: string) =>
  `<span class="html-diff-${type}-text-wrapper">${text}</span>`

describe('self-closing tags', () => {
  it.each([
    ['<br/>', '<br />'],
    ['<br />', '<br/>'],
    ['<input/>', '<input />'],
    ['<input />', '<input/>'],
    ['<hr/>', '<hr>'],
    ['<hr>', '<hr/>'],
    ['<input/>', '<input data-url="https://example.com/a/b" value="x > y" />'],
    ['<input data-url="https://example.com/a/b" value="x > y" />', '<input/>'],
  ])('pairs %s with %s while replacing adjacent text', (oldTag, newTag) => {
    const diff = new HtmlDiff(
      `<div>before ${oldTag}hello</div>`,
      `<div>before ${newTag}world</div>`,
    )

    expect(diff.getUnifiedContent()).toBe(
      `<div>before ${newTag}${mark('delete', 'hello')}${mark('create', 'world')}</div>`,
    )
    expect(diff.getSideBySideContents()).toEqual([
      `<div data-seq="1">before ${oldTag}${mark('delete', 'hello')}</div>`,
      `<div data-seq="1">before ${newTag}${mark('create', 'world')}</div>`,
    ])
  })
})
