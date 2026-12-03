/*
 * src/components/PhoneFrame.jsx
 * Layout shell component that wraps all app screens via `children`.
 * On desktop (> 480px) it simulates a 412x917 mobile device frame;
 * on real mobile screens it expands seamlessly to fill 100dvh.
 */

import './PhoneFrame.css'

function PhoneFrame({ children }) {
  return (
    <div className="phone-viewport">
      <main className="phone-frame">{children}</main>
    </div>
  )
}

export default PhoneFrame
