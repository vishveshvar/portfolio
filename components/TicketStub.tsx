"use client";

import { forwardRef, useSyncExternalStore } from "react";
import styles from "./Inquiry.module.css";

type TicketStubProps = {
  ticketCode?: string;
};

const emptySubscribe = () => () => {};

function getClientDateLabel() {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  }).format(new Date());
}

const TicketStub = forwardRef<HTMLElement, TicketStubProps>(function TicketStub(
  { ticketCode = "DEV / 001" },
  ref,
) {
  const dateLabel = useSyncExternalStore(
    emptySubscribe,
    getClientDateLabel,
    () => "Pass",
  );

  return (
    <footer ref={ref} className={`label ${styles.ticketStub}`}>
      <span>{ticketCode}</span>
      <span>{dateLabel} · Freelance</span>
      <i className={styles.barcode} />
    </footer>
  );
});

export default TicketStub;
