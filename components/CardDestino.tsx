import styles from "../styles/CardDestino.module.css";

type Destino = {
  id: string;
  nome: string;
  imagem: string;
  descricao: string;
};

type Props = {
  destino: Destino;
};

export default function CardDestino({ destino }: Props) {
  return (
    <a className={styles.card}>
      <img src={destino.imagem} alt={destino.nome} className={styles.imagem} />
      <h3>{destino.nome}</h3>
      <p>{destino.descricao}</p>
    </a>
  );
}
