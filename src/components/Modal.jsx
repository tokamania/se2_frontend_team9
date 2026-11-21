/**
 * Centered pop-up over a dimmed page (mockups M-8 warning, M-9 success).
 *
 * @param {Object} props
 * @param {string} props.title
 * @param {'error'|'success'} [props.type='success']
 * @param {string} props.buttonLabel
 * @param {() => void} props.onClose - Called by the button
 * @param {import('react').ReactNode} props.children
 */
export default function Modal({ title, type = 'success', buttonLabel, onClose, children }) {
  return (
    <div className="modal-backdrop">
      <div className={`modal modal-${type}`} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title">{title}</h2>
        <div>{children}</div>
        <button type="button" className="btn btn-primary" onClick={onClose} autoFocus>
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}
