import { useState } from "react";
import { Icon } from "./Icons.jsx";
import { useT } from "../i18n.js";

export default function CopyField({ label, value, href, icon = "copy" }) {
  const t = useT();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const area = document.createElement("textarea");
        area.value = value;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="copy-field">
      <span className="copy-field-label">{label}</span>
      <div className="copy-field-row">
        {href ? (
          <a className="copy-field-value" href={href}>
            {value}
          </a>
        ) : (
          <span className="copy-field-value">{value}</span>
        )}
        <button
          type="button"
          className={copied ? "copy-btn is-copied" : "copy-btn"}
          onClick={handleCopy}
          aria-label={t.contacts.copy}
        >
          <Icon name={copied ? "check" : icon} size={16} />
          <span>{copied ? t.contacts.copied : t.contacts.copy}</span>
        </button>
      </div>
    </div>
  );
}
