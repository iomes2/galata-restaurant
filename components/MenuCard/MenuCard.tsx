import Image from "next/image";
import styles from "./MenuCard.module.css";

interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  image?: string;
}

export default function MenuCard({ name, description, price, image }: MenuCardProps) {
  return (
    <div className={`glass-card ${styles.card}`}>
      {image && (
        <div className={styles.imageWrapper}>
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={styles.image}
          />
        </div>
      )}
      
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.name}>{name}</h3>
          <span className={styles.dots}></span>
          <span className={styles.price}>{price} €</span>
        </div>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
