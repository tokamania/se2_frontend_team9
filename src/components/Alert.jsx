/**
 * Coloured message box used for errors and confirmations
 * (e.g. M-2 "Ride Published Successfully!", M-3 invalid departure time).
 *
 * @param {Object} props
 * @param {'error'|'success'|'info'} [props.type='info']
 * @param {import('react').ReactNode} props.children
 */
export default function Alert({ type = 'info', children }) {
  return (
    <div className={`alert alert-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  );
}
