import { useState } from 'react'
import { friendLink } from './api'

// Copies the link that makes whoever opens it your friend, no shared session
// needed. The button says what happened, since nothing else on screen changes.
export default function AddFriend({ inviteCode, primary = false }: { inviteCode: string; primary?: boolean }) {
  const [copied, setCopied] = useState(false)
  // Where the clipboard is blocked, the link itself, to copy by hand.
  const [shown, setShown] = useState(false)
  const link = friendLink(inviteCode)
  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 4000)
    } catch (err) {
      console.error('copying the friend link failed', err)
      setShown(true)
    }
  }
  if (shown) {
    return (
      <input
        className="friend-link"
        aria-label="Friend link"
        readOnly
        autoFocus
        value={link}
        onFocus={(e) => e.currentTarget.select()}
      />
    )
  }
  return (
    <button type="button" className={primary ? 'compete-btn primary' : 'compete-btn'} onClick={copy}>
      <span aria-live="polite">{copied ? 'Link copied. Send it to them' : 'Add friend'}</span>
    </button>
  )
}
