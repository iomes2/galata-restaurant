import styles from "./MenuList.module.css";

interface MenuLineItem {
  name: string;
  description?: string;
  note?: string;
  price?: string;
  priceM?: string;
  priceL?: string;
  priceSingle?: string;
  priceMenu?: string;
}

interface MenuSectionProps {
  title: string;
  subtitle?: string;
  note?: string;
  items: MenuLineItem[];
  columns?: boolean;
}

function formatPrice(item: MenuLineItem): string {
  if (item.priceM && item.priceL) return `M ${item.priceM}€ / L ${item.priceL}€`;
  if (item.priceSingle && item.priceMenu) return `${item.priceSingle}€ / ${item.priceMenu}€`;
  if (item.price) return `${item.price}€`;
  return "";
}

export function MenuSection({ title, subtitle, note, items, columns = true }: MenuSectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h3 className={styles.sectionTitle}>{title}</h3>
        {subtitle && <p className={styles.sectionSubtitle}>{subtitle}</p>}
      </div>
      <div className={columns ? styles.grid : undefined}>
        {items.map((item) => (
          <div className={styles.row} key={item.name}>
            <div className={styles.rowMain}>
              <span className={styles.rowName}>
                {item.name}
                {item.note ? ` (${item.note})` : ""}
              </span>
              {item.description && (
                <span className={styles.rowDescription}>{item.description}</span>
              )}
            </div>
            <span className={styles.rowDots}></span>
            <span className={styles.rowPrice}>{formatPrice(item)}</span>
          </div>
        ))}
      </div>
      {note && <p className={styles.sectionNote}>{note}</p>}
    </section>
  );
}

interface DrinkGroup {
  label: string;
  items: { name: string; price: string }[];
}

interface DrinksSectionProps {
  title: string;
  groups: DrinkGroup[];
}

export function DrinksSection({ title, groups }: DrinksSectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h3 className={styles.sectionTitle}>{title}</h3>
      </div>
      {groups.map((group) => {
        const uniformPrice = group.items.every((item) => item.price === group.items[0].price);
        return (
          <div className={styles.drinkGroup} key={group.label}>
            <div className={styles.drinkGroupHeader}>
              <span className={styles.drinkGroupLabel}>{group.label}</span>
              {uniformPrice && <span className={styles.drinkPrice}>{group.items[0]?.price}€</span>}
            </div>
            <div className={styles.drinkChips}>
              {group.items.map((item) => (
                <span className={styles.drinkChip} key={item.name}>
                  {item.name}
                  {!uniformPrice && ` — ${item.price}€`}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
