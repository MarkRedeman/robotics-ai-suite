// SPDX-FileCopyrightText: (C) 2026 Intel Corporation
// SPDX-License-Identifier: Apache-2.0

import { useHistory } from "@docusaurus/router";
import {
  DocSidebarItemsExpandedStateProvider,
  useActiveDocContext,
  useVisibleSidebarItems,
  type GlobalVersion,
} from "@docusaurus/plugin-content-docs/client";
import { useNavbarMobileSidebar } from "@docusaurus/theme-common/internal";
import DocSidebarItems from "@theme-original/DocSidebarItems";
import DocSidebarItem from "@theme/DocSidebarItem";
import { createContext, useContext, type ComponentProps } from "react";

import styles from "./styles.module.css";

const sections = [
  { sidebar: "developmentStackSidebar", label: "Overview" },
  { sidebar: "physicalAiStudioSidebar", label: "Physical AI Studio" },
  { sidebar: "physicalAiTrainingSidebar", label: "Physical AI Learning" },
  { sidebar: "physicalAiRuntimeSidebar", label: "Physical AI Runtime" },
];

const IndependentCategories = createContext(false);
type SidebarProps = ComponentProps<typeof DocSidebarItems>;

function SectionPicker({ selected, activeVersion }: {
  selected: (typeof sections)[number];
  activeVersion: GlobalVersion;
}) {
  const history = useHistory();
  const mobileSidebar = useNavbarMobileSidebar();

  return (
    <li className={styles.picker}>
      <label>
        Documentation section
        <select
          value={selected.sidebar}
          onChange={(event) => {
            const target = activeVersion.sidebars?.[event.currentTarget.value]?.link;
            if (!target) return;
            if (mobileSidebar.shown) mobileSidebar.toggle();
            history.push(target.path);
          }}
        >
          {sections.map(({ sidebar, label }) => (
            <option key={sidebar} value={sidebar}>
              {label}
            </option>
          ))}
        </select>
      </label>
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
  const independent = selected != null && selected.sidebar !== "developmentStackSidebar";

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
