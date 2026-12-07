"use client";

import { Trash2 } from "lucide-react";
import { useTransition, useState } from "react";

import { deleteApplication } from "@/app/actions/applications";
import ConfirmationModal from "./ConfirmationModal";

interface Props {
  applicationId: string;
  applicationName: string;
}

export default function DeleteApplicationButton({
  applicationId,
  applicationName,
}: Props) {
  const [isPending, startTransition] = useTransition();
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleDelete() {

    startTransition(() => {
      deleteApplication(applicationId);
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        disabled={isPending}
        aria-label={`Delete ${applicationName}`}
        title="Delete application"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-red-500 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Trash2 size={16} />
      </button>

      <ConfirmationModal
        isModalOpen={isModalOpen}
        title={`Delete ${applicationName}?`}
        message="This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={() => {
          handleDelete();
        }}
        onCancel={() => setIsModalOpen(false)}
        danger
      />
    </>
  );
}
