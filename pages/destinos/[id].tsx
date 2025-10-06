import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import destinos from "../../data/destinos";

export default function DestinoDetalhe() {
  const router = useRouter();
  const { id } = router.query;

  const destino = destinos.find((d) => d.id === id);

  if (!destino) {
    return (
      <Layout>
        <p>Destino não encontrado.</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <h1>{destino.nome}</h1>
      <img src={destino.imagem} alt={destino.nome} style={{ maxWidth: "600px" }} />
      <p>{destino.descricao}</p>
    </Layout>
  );
}
