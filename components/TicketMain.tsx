"use client";

import { forwardRef } from "react";
import styles from "./Inquiry.module.css";

type TicketMainProps = {
  name: string;
  company: string;
  service: string;
};

const TicketMain = forwardRef<HTMLDivElement, TicketMainProps>(
  function TicketMain({ name, company, service }, ref) {
    return (
      <div ref={ref} className={styles.ticketMain}>
        <div className={`label ${styles.ticketTop}`}>
          <b>✳ Vishveshvar</b> Admit one
        </div>
        <span className={`label ${styles.ticketKind}`}>Project inquiry</span>
        <strong className={styles.ticketName}>{name.trim() || "Your name"}</strong>
        {company.trim() && <p className={styles.ticketMeta}>{company.trim()}</p>}
        <p key={service} className={styles.ticketMeta}>
          {service}
        </p>
      </div>
    );
  },
);

export default TicketMain;
