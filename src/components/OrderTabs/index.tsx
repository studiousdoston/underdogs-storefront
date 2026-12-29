import styles from "./OrderTabs.module.css";

const tabs = ["In the cart", "On the process", "Finished Orders"];

// Controlled by the Orders page, so it can open on a tab passed in router state
type OrderTabsProps = {
  activeTab: string;
  onChange: (tab: string) => void;
};

export function OrderTabs({ activeTab, onChange }: OrderTabsProps) {
  return (
    <div className={styles.tabs}>
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`${styles.tab} ${tab === activeTab ? styles.active : ""}`}
          onClick={() => onChange(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
