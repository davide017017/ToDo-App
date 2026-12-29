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
            className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-white p-6 sm:p-8 text-center shadow-lg backdrop:bg-gray-800/60"
        >
            <h2 id="titolo-conferma" className="text-lg font-semibold mb-4 text-black">Conferma Eliminazione</h2>
            <p id="testo-conferma" className="text-gray-700 mb-6 break-anywhere">
                Sei sicuro di voler eliminare la lista <strong>{listName}</strong>? Questa azione è irreversibile.
            </p>
            <div className="flex justify-center gap-4">
                <button type="button" onClick={onConfirm} className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md">
                    Sì, Elimina
                </button>
                <button ref={cancelRef} type="button" onClick={onCancel} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium py-2 px-4 rounded-md">
                    No, Annulla
                </button>
            </div>
        </dialog>
    );
};

export default ConfirmationDialog;
