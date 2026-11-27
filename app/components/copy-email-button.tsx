"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";
import styles from "../page.module.css";

type CopyEmailButtonProps = {
  email: string;
};

export default function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        setStatus("error");
        return;
      }

      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  };

  const label =
    status === "copied"
      ? "Email copied"
      : status === "error"
        ? "Unable to copy email"
        : "Copy email address";

  return (
    <button type="button" className={styles.contactAction} onClick={copyEmail}>
      {status === "copied" ? (
        <CheckIcon className={styles.contactActionIcon} />
      ) : (
        <CopyIcon className={styles.contactActionIcon} />
      )}
      {label}
      <span className="srOnly" role="status">
        {status === "copied"
          ? "Email address copied to clipboard."
          : status === "error"
            ? "Unable to copy the email address."
            : ""}
      </span>
    </button>
  );
}
