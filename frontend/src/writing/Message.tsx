import React from 'react'
import { Frame } from './Frame'

export default function Message() {
  return <Frame color="red" back="/#contact" label="Contact">
    <h1 className="pub-title">Write a <em>message.</em></h1>
    <form className="write-form" onSubmit={event => {
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      const body = [data.get('name') && 'Name: ' + data.get('name'), data.get('message')].filter(Boolean).join('\n\n')
      window.location.href = 'mailto:edwin.villa2@icloud.com?subject=' +
        encodeURIComponent(String(data.get('subject') || 'Portfolio inquiry')) + '&body=' + encodeURIComponent(body)
    }}>
      <label>Name<input name="name" autoComplete="name"/></label>
      <label>Subject<input name="subject"/></label>
      <label>Message<textarea name="message" rows={6} required/></label>
      <button className="eg-link">Open email app ↗</button>
    </form>
    <div className="pub-actions"><a className="eg-link" href="mailto:edwin.villa2@icloud.com">edwin.villa2@icloud.com</a>
      <a className="eg-link" href="https://github.com/Edwinvilla72">GitHub</a></div>
  </Frame>
}
