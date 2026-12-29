import React, { useLayoutEffect, useRef } from 'react';

interface ConfirmationDialogProps {
    listName: string;
    onConfirm: () => void;
    onCancel: () => void;
}

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({ listName, onConfirm, onCancel }) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const cancelRef = useRef<HTMLButtonElement>(null);

    // La chiusura esplicita restituisce il focus al pulsante che ha aperto la finestra.
    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        dialog?.showModal();
        cancelRef.current?.focus();
        return () => dialog?.close();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="titolo-conferma"
            aria-describedby="testo-conferma"
            onCancel={event => {
                event.preventDefault();
                onCancel();
            }}
            className="panel m-auto w-[calc(100%-2rem)] max-w-md p-6 backdrop:bg-slate-950/70"
        >
            <h2 id="titolo-conferma" className="mb-2 text-lg font-semibold text-slate-900">Conferma Eliminazione</h2>
            <p id="testo-conferma" className="mb-6 break-anywhere">
                Sei sicuro di voler eliminare la lista <strong>{listName}</strong>? Questa azione è irreversibile.
            </p>
            <div className="flex flex-wrap gap-2">
                <button type="button" onClick={onConfirm} className="btn btn-danger">
                    Sì, Elimina
                </button>
                <button ref={cancelRef} type="button" onClick={onCancel} className="btn btn-secondary">
                    No, Annulla
                </button>
            </div>
        </dialog>
    );
};

export default ConfirmationDialog;
