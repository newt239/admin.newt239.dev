import { useState } from "react";

import { AlertDialog, AlertDialogTitle, Button, DialogTrigger, Modal, toast } from "@ginga-ui/core";
import { IconAlertTriangle, IconTrash, IconX } from "@tabler/icons-react";

import { DangerButton } from "#/components/DangerButton/index.tsx";

import styles from "./DeleteButton.module.css";

type DeleteButtonProps = {
  title: string;
  target: string;
  size?: "sm" | "md";
  variant?: "ghost" | "outline";
  onConfirm: () => Promise<void>;
};

export const DeleteButton = ({
  title,
  target,
  size = "md",
  variant = "outline",
  onConfirm,
}: DeleteButtonProps) => {
  const [isDeleting, setIsDeleting] = useState(false);
  return (
    <DialogTrigger>
      <DangerButton variant={variant} size={size} startIcon={<IconTrash size={16} />}>
        削除する
      </DangerButton>
      <Modal>
        <AlertDialog variant="danger">
          {({ close }) => (
            <>
              <AlertDialogTitle icon={<IconAlertTriangle size={20} />}>{title}</AlertDialogTitle>
              <p>「{target}」を削除します。この操作は取り消せません。</p>
              <div className={styles.actions}>
                <Button variant="outline" startIcon={<IconX size={16} />} onPress={close}>
                  キャンセルする
                </Button>
                <DangerButton
                  disabled={isDeleting}
                  startIcon={<IconTrash size={16} />}
                  onPress={async () => {
                    setIsDeleting(true);
                    try {
                      await onConfirm();
                      close();
                    } catch (error) {
                      toast.danger("削除できませんでした", {
                        description: error instanceof Error ? error.message : String(error),
                      });
                    } finally {
                      setIsDeleting(false);
                    }
                  }}
                >
                  削除する
                </DangerButton>
              </div>
            </>
          )}
        </AlertDialog>
      </Modal>
    </DialogTrigger>
  );
};
