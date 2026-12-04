"use client";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle, SpinnerGap, Trash, WarningCircle } from "@phosphor-icons/react";
import type { ActionState } from "./actions";

export function ActionBanner({ state }: { state: ActionState }) {
  if (!state) return null;
  return (
    <div
      key={state.ts}
      className={`admin-feedback ${state.ok ? "admin-feedback-ok" : "admin-feedback-err"}`}
      role="status"
      aria-live="polite"
    >
      {state.ok ? <CheckCircle size={16} weight="bold" /> : <WarningCircle size={16} weight="bold" />}
      <span>{state.message}</span>
    </div>
  );
}

export function SubmitBtn({
  label,
  pendingLabel = "Сохраняем…",
  variant = "dark",
}: {
  label: string;
  pendingLabel?: string;
  variant?: "dark" | "primary";
}) {
  const { pending } = useFormStatus();
  return (
    <button
      className={`cta ${variant === "primary" ? "cta-primary" : "cta-dark"}`}
      type="submit"
      disabled={pending}
    >
      {pending && <SpinnerGap size={15} className="spin" />}
      {pending ? pendingLabel : label}
    </button>
  );
}

export function ConfirmDeleteBtn({
  id,
  action,
  label = "Удалить",
}: {
  id: number;
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  label?: string;
}) {
  const [armed, setArmed] = useState(false);
  const [state, formAction, pending] = useActionState(action, null);

  if (!armed) {
    return (
      <div className="confirm-wrap">
        <button
          type="button"
          className="danger-btn"
          onClick={() => setArmed(true)}
        >
          <Trash size={14} weight="bold" />
          {label}
        </button>
        {state && !state.ok && <ActionBanner state={state} />}
      </div>
    );
  }

  return (
    <form action={formAction} className="confirm-wrap">
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="danger-btn danger-btn-solid" disabled={pending}>
        {pending ? "Удаляем…" : "Точно удалить?"}
      </button>
      <button type="button" className="admin-cancel-btn" onClick={() => setArmed(false)} disabled={pending}>
        Отмена
      </button>
    </form>
  );
}
