import { useEffect } from "react";

export default function ConfirmDialog({ onConfirm, onCancel }) {

  // Close modal on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onCancel]);

  return (
    <div className="modal show d-block bg-dark bg-opacity-50">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content shadow-lg border-0">

          {/* Header */}
          <div className="modal-header bg-danger text-white">
            <h5 className="modal-title">Confirm Deletion</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onCancel}
            ></button>
          </div>

          {/* Body */}
          <div className="modal-body text-center py-4">
            <div className="mb-3">
              <i className="bi bi-exclamation-triangle-fill text-danger fs-1"></i>
            </div>
            <p className="fs-5 fw-semibold mb-1">
              Are you sure you want to delete this task?
            </p>
            <p className="text-muted small">
              This action cannot be undone.
            </p>
          </div>

          {/* Footer */}
          <div className="modal-footer justify-content-center">
            <button
              type="button"
              className="btn btn-outline-secondary px-4"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-danger px-4"
              onClick={onConfirm}
            >
              Yes, Delete
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
