import Link from "next/link";
import styles from "../styles/Layout.module.css";

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <div>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <Link className={styles.link} href="/">Home</Link>
          <Link className={styles.link} href="/destinos">Destinos</Link>
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <p>© 2025 Portal de Viagens</p>
      </footer>
    </div>
  );
}
