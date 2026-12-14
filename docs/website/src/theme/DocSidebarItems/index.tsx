// SPDX-FileCopyrightText: (C) 2026 Intel Corporation
// SPDX-License-Identifier: Apache-2.0

import { useHistory, useLocation } from "@docusaurus/router";
import {
  DocSidebarItemsExpandedStateProvider,
  useActiveDocContext,
  useVisibleSidebarItems,
  type GlobalVersion,
} from "@docusaurus/plugin-content-docs/client";
import { useNavbarMobileSidebar } from "@docusaurus/theme-common/internal";
import DocSidebarItems from "@theme-original/DocSidebarItems";
import DocSidebarItem from "@theme/DocSidebarItem";
import clsx from "clsx";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import styles from "./styles.module.css";

const sections = [
  { sidebar: "developmentStackSidebar", label: "Robotics AI Suite" },
  { sidebar: "physicalAiStudioSidebar", label: "Physical AI Studio", shortLabel: "Studio" },
  { sidebar: "physicalAiTrainingSidebar", label: "Physical AI Learning", shortLabel: "Learning" },
  { sidebar: "physicalAiRuntimeSidebar", label: "Physical AI Runtime", shortLabel: "Runtime" },
] as const;

const productSections = sections.filter((section) => section.sidebar !== "developmentStackSidebar");
const suiteSection = sections[0];

const IndependentCategories = createContext(false);
type SidebarProps = ComponentProps<typeof DocSidebarItems>;
type Section = (typeof sections)[number];

function SectionPicker({ selected, activeVersion }: {
  selected: Section | undefined;
  activeVersion: GlobalVersion;
}) {
  const history = useHistory();
  const { pathname } = useLocation();
  const mobileSidebar = useNavbarMobileSidebar();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const menuId = useId();

  const physicalAiActive = selected != null && selected.sidebar !== suiteSection.sidebar;
  const physicalAiLabel = physicalAiActive ? selected.shortLabel : "Physical AI";

  const navigateTo = (sidebar: string) => {
    const target = activeVersion.sidebars?.[sidebar]?.link;
    if (!target) return;
    setOpen(false);
    if (mobileSidebar.shown) mobileSidebar.toggle();
    history.push(target.path);
  };

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const openAndFocusMenu = (focusLast = false) => {
    setOpen(true);
    requestAnimationFrame(() => {
      const items = menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]');
      if (!items?.length) return;
      items[focusLast ? items.length - 1 : 0].focus();
    });
  };

  const onTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openAndFocusMenu(false);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openAndFocusMenu(true);
    }
  };

  const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLUListElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'),
    );
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    let next = -1;
    if (event.key === "ArrowDown") next = (current + 1) % items.length;
    else if (event.key === "ArrowUp") next = (current - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    if (next >= 0) {
      event.preventDefault();
      items[next]?.focus();
    }
  };

  return (
    <li ref={rootRef} className={styles.picker}>
      <div className={styles.tabList} role="tablist" aria-label="Product">
        <button
          type="button"
          role="tab"
          aria-selected={!physicalAiActive}
          className={clsx(styles.tab, !physicalAiActive && styles.tabActive)}
          onClick={() => navigateTo(suiteSection.sidebar)}
        >
          <span className={styles.tabLabel}>{suiteSection.label}</span>
        </button>
        <button
          ref={triggerRef}
          type="button"
          role="tab"
          aria-selected={physicalAiActive}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={menuId}
          className={clsx(
            styles.tab,
            physicalAiActive && styles.tabActive,
            open && styles.tabOpen,
          )}
          onClick={() => setOpen((prev) => !prev)}
          onKeyDown={onTriggerKeyDown}
        >
          <span className={styles.tabLabel}>{physicalAiLabel}</span>
          <svg
            className={clsx(styles.chevron, open && styles.chevronOpen)}
            width="11"
            height="11"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 4.5L6 7.5L9 4.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {open && (
        <ul
          ref={menuRef}
          id={menuId}
          className={styles.menu}
          role="menu"
          aria-label="Physical AI products"
          onKeyDown={onMenuKeyDown}
        >
          {productSections.map(({ sidebar, label }) => {
            const isActive = selected?.sidebar === sidebar;
            return (
              <li key={sidebar} role="none">
                <button
                  type="button"
                  role="menuitem"
                  aria-current={isActive ? "page" : undefined}
                  className={clsx(styles.menuItem, isActive && styles.menuItemActive)}
                  onClick={() => navigateTo(sidebar)}
                >
                  <span>{label}</span>
                  {isActive && (
                    <svg
                      className={styles.check}
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}

function IndependentSidebarItems({ items, ...props }: SidebarProps) {
  const visibleItems = useVisibleSidebarItems(items, props.activePath);

  // Give each item its own expansion state so opening it doesn't close siblings.
  return visibleItems.map((item, index) => (
    <DocSidebarItemsExpandedStateProvider key={index}>
      <DocSidebarItem
        item={props.level === 1 && item.type === "category" ? { ...item, collapsed: false } : item}
        index={index}
        {...props}
      />
    </DocSidebarItemsExpandedStateProvider>
  ));
}

function TopLevelSidebarItems(props: SidebarProps) {
  const { activeDoc, activeVersion } = useActiveDocContext(undefined);
  const selected = sections.find(({ sidebar }) => sidebar === activeDoc?.sidebar);
  const independent = selected != null && selected.sidebar !== suiteSection.sidebar;

  return (
    <>
      {selected && activeVersion && <SectionPicker selected={selected} activeVersion={activeVersion} />}
      {independent ? (
        <IndependentCategories.Provider key={selected.sidebar} value={true}>
          <IndependentSidebarItems {...props} />
        </IndependentCategories.Provider>
      ) : (
        <DocSidebarItems {...props} />
      )}
    </>
  );
}

export default function DocSidebarItemsWrapper(props: SidebarProps) {
  const independent = useContext(IndependentCategories);
  if (props.level === 1) return <TopLevelSidebarItems {...props} />;
  return independent ? <IndependentSidebarItems {...props} /> : <DocSidebarItems {...props} />;
}
