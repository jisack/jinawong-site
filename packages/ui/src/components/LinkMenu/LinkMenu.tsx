import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import buttonStyles from "../Button/Button.module.scss";
import styles from "./LinkMenu.module.scss";

export interface LinkMenuItem {
  href: string;
  /** Main text, e.g. "@jisack". */
  label: string;
  /** Short qualifier shown after the label, e.g. "Main". */
  note?: string;
  /** Link `rel`. Defaults to "noopener". */
  rel?: string;
}

export interface LinkMenuProps {
  /** Visible trigger text. */
  label: ReactNode;
  items: LinkMenuItem[];
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  /** Icon before the trigger label. Decorative. */
  leadingIcon?: ReactNode;
  /** Icon before every item. Decorative. */
  itemIcon?: ReactNode;
  /** Accessible name of the list of links. */
  menuLabel?: string;
  className?: string;
}

/**
 * A disclosure of links built on `<details>/<summary>`: opens and closes with no JavaScript.
 * `bindLinkMenus()` from `@jj/ui/theme` adds Esc, click-outside and focus-out closing.
 */
export function LinkMenu({
  label,
  items,
  variant = "ghost",
  size = "md",
  leadingIcon,
  itemIcon,
  menuLabel,
  className,
}: LinkMenuProps) {
  return (
    <details className={cx(styles.menu, className)} data-link-menu="">
      <summary className={cx(buttonStyles.button, buttonStyles[variant], buttonStyles[size], styles.trigger)}>
        {leadingIcon && (
          <span className={buttonStyles.icon} aria-hidden="true">
            {leadingIcon}
          </span>
        )}
        <span>{label}</span>
        <svg
          className={styles.chevron}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <ul className={styles.panel} aria-label={menuLabel} data-link-menu-panel="">
        {items.map((item) => (
          <li key={item.href}>
            <a className={styles.item} href={item.href} rel={item.rel ?? "noopener"}>
              {itemIcon && (
                <span className={styles.itemIcon} aria-hidden="true">
                  {itemIcon}
                </span>
              )}
              <span className={styles.itemLabel}>{item.label}</span>
              {item.note && (
                <>
                  <span className={styles.sep} aria-hidden="true">
                    ·
                  </span>
                  <span className={styles.note}>{item.note}</span>
                </>
              )}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
