import React, { useEffect } from 'react'

const Alert = (props) => {
  const { alert, onClose } = props;

  const capi = (word) => {
    if (word === "danger") {
      word = "error"
    }
    const lower = word.toLowerCase();
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }

  // Auto-dismiss alert after 5 seconds
  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => {
        if (onClose) {
          onClose();
        }
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [alert, onClose]);
  
  if (!alert) return null;

  return (
    <div style={{ position: 'fixed', top: '10px', right: '10px', zIndex: '9999', minWidth: '300px' }}>
      <div
        className={`alert alert-${alert.type} alert-dismissible fade show`}
        role="alert"
      >
        <strong>{capi(alert.type)}</strong>: {alert.msg}
        <button
          type="button"
          className="btn-close"
          onClick={onClose}
          aria-label="Close"
        ></button>
      </div>
    </div>
  )
}

export default Alert