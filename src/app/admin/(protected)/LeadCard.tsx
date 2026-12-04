"use client";
import { useActionState } from "react";
import { Phone, WhatsappLogo } from "@phosphor-icons/react";
import { deleteLead, updateLead } from "./actions";
import { ActionBanner, ConfirmDeleteBtn, SubmitBtn } from "./AdminUi";
import { LEAD_STATUSES, type LeadItem } from "./leadTypes";

const fmt = (n: number) => new Intl.NumberFormat("ru-RU").format(n);

export function LeadCard({ lead }: { lead: LeadItem }) {
  const [state, formAction] = useActionState(updateLead, null);
  const digits = lead.phone.replace(/\D/g, "");
  const waPhone = digits.startsWith("8") && digits.length === 11 ? `7${digits.slice(1)}` : digits;
  const telHref = `tel:${lead.phone.replace(/[^+\d]/g, "")}`;
  const statusLabel = LEAD_STATUSES.find((s) => s.value === lead.status)?.label ?? lead.status;

  return (
    <article className="lead-item">
      <div className="lead-item-head">
        <div className="lead-item-primary">
          <span className={`status-pill status-${lead.status}`}>{statusLabel}</span>
          <a className="lead-phone" href={telHref}>{lead.phone}</a>
          {lead.messenger && <span className="lead-tag">{lead.messenger}</span>}
        </div>
        <div className="lead-quick-links">
          <a className="lead-icon-btn" href={telHref} title="Позвонить" aria-label="Позвонить">
            <Phone size={15} weight="bold" />
            <span>Позвонить</span>
          </a>
          {waPhone.length >= 10 && (
            <a
              className="lead-icon-btn"
              href={`https://wa.me/${waPhone}`}
              target="_blank"
              rel="noreferrer"
              title="Написать в WhatsApp"
              aria-label="Написать в WhatsApp"
            >
              <WhatsappLogo size={15} weight="bold" />
              <span>WA</span>
            </a>
          )}
          <span className="lead-date">{lead.createdAt ?? "—"}</span>
        </div>
      </div>

      <div className="lead-item-specs">
        <span><b>Объект:</b> {lead.objectType}</span>
        <span><b>Локация:</b> {lead.location ?? "Не указана"}</span>
        <span><b>Трасса:</b> {lead.length} м · {lead.drainage === "pump" ? "насос" : lead.drainage === "well" ? "колодец" : "самотёк"}</span>
        <span><b>Ориентир:</b> {fmt(lead.estimateMin)}–{fmt(lead.estimateMax)} ₽</span>
        {lead.problem && <span><b>Симптом:</b> {lead.problem}</span>}
        {lead.soil && <span><b>Грунт:</b> {lead.soil}</span>}
      </div>

      <form className="lead-item-controls" action={formAction}>
        <input type="hidden" name="id" value={lead.id} />
        <select className="status-select" name="status" defaultValue={lead.status} aria-label="Статус заявки">
          {LEAD_STATUSES.map((s) => (
            <option value={s.value} key={s.value}>{s.label}</option>
          ))}
        </select>
        <input
          className="note-input"
          name="note"
          defaultValue={lead.managerNote ?? ""}
          placeholder="Заметка инженера / менеджера…"
        />
        <div className="lead-item-btns">
          <SubmitBtn label="Сохранить" />
        </div>
      </form>

      <div className="lead-item-foot">
        <div>{state && <ActionBanner state={state} />}</div>
        <ConfirmDeleteBtn id={lead.id} action={deleteLead} label="Удалить" />
      </div>
    </article>
  );
}
