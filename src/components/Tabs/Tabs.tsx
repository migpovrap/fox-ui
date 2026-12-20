"use client";

import React from "react";
import styles from "./Tabs.module.css";
import { cn } from "../../utils/cn";
import { useControllableState } from "../../utils/useControllableState";

export interface TabItem {
  /** Tab id */
  id: string;
  /** Tab Name */
  name: string;
  /** Tab icon */
  icon?: React.ReactNode;
  /** Tab content */
  content: React.ReactNode;
  /** Disable tab */
  disabled?: boolean;
}

export interface TabsClassNames {
  root?: string;
  tabBar?: string;
  tabButton?: string;
  tabContent?: string;
}

export interface TabsProps extends Omit<React.ComponentPropsWithRef<"div">, "onChange"> {
  /** Tab items */
  tabs: TabItem[];
  /** Active tab ID */
  value?: string;
  /** Initial active tab ID */
  defaultValue?: string;
  /** onChange handler for active tab changes */
  onChange?: (_id: string) => void;
  /** Horizontal alignment @default "start" */
  align?: "start" | "center" | "end";
  /** Tab button size @default "md" */
  size?: "sm" | "md" | "lg";
  /** Full width tabs @default false */
  fullWidth?: boolean;
  /** Custom class name overrides for internal slots */
  classNames?: TabsClassNames;
}

export function Tabs({
  tabs,
  value,
  defaultValue,
  onChange,
  align = "start",
  size = "md",
  fullWidth = false,
  className,
  classNames,
  ref,
  ...props
}: TabsProps) {
  const [activeTab, setActiveTab] = useControllableState({
    prop: value,
    defaultProp: defaultValue || tabs[0]?.id,
    onChange,
  });

  const handleTabClick = (id: string) => {
    setActiveTab(id);
  };

  const activeContent = tabs.find((tab) => tab.id === activeTab)?.content;

  return (
    <div
      ref={ref}
      className={cn(styles.tabsContainer, styles[`size-${size}`], className, classNames?.root)}
      {...props}>
      <nav
        className={cn(
          styles.tabBar,
          styles[`align-${align}`],
          fullWidth && styles.fullWidth,
          classNames?.tabBar
        )}
        role="tablist">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              aria-disabled={tab.disabled}
              disabled={tab.disabled}
              className={cn(
                styles.tabButton,
                styles[`tabButton-${size}`],
                isActive && styles.activeTab,
                fullWidth && styles.tabButtonFullWidth,
                tab.disabled && styles.disabledTab,
                classNames?.tabButton
              )}
              onClick={() => !tab.disabled && handleTabClick(tab.id)}>
              {tab.icon && <span className={styles.tabIcon}>{tab.icon}</span>}
              <span>{tab.name}</span>
            </button>
          );
        })}
      </nav>
      <div className={cn(styles.tabContent, classNames?.tabContent)} role="tabpanel">
        {activeContent}
      </div>
    </div>
  );
}
