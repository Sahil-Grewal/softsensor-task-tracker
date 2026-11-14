import { AlertTriangle, X } from 'lucide-react'

type ConfirmDialogProps = {
    isOpen: boolean
    title: string
    message: string
    onConfirm: () => void
    onCancel: () => void
    isLoading?: boolean
}

function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel, isLoading = false, }: ConfirmDialogProps) {
    if (!isOpen) return null

    return (
        <div
            className="modal-overlay"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !isLoading) {
                    onCancel()
                }
            }}
        >
            <div
                className="confirm-dialog"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="dialog-title"
                aria-describedby="dialog-message"
            >
                <button
                    type="button"
                    className="modal-close"
                    onClick={onCancel}
                    disabled={isLoading}
                    aria-label="Close dialog"
                >
                    <X size={20} />
                </button>

                <div className="dialog-icon">
                    <AlertTriangle size={24} />
                </div>

                <h2 id="dialog-title">{title}</h2>
                <p id="dialog-message">{message}</p>

                <div className="dialog-actions">
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={onCancel}
                        disabled={isLoading}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className="confirm-delete-button"
                        onClick={onConfirm}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Deleting...' : 'Delete'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmDialog
