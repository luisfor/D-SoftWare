import ConfirmModal from './ConfirmModal';

interface DeleteUserModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    userName?: string;
    isLoading?: boolean;
}

export default function DeleteUserModal({ isOpen, onClose, onConfirm, userName, isLoading = false }: DeleteUserModalProps) {
    return (
        <ConfirmModal
            isOpen={isOpen}
            onClose={onClose}
            onConfirm={onConfirm}
            title="¿Eliminar usuario?"
            message={
                <span>
                    Estás a punto de eliminar permanentemente al usuario <span className="font-bold text-gray-900 dark:text-white">{userName}</span>.
                    <br className="hidden md:block" /> Esta acción no se puede deshacer.
                </span>
            }
            confirmText="Sí, Eliminar"
            variant="danger"
            isLoading={isLoading}
        />
    );
}
