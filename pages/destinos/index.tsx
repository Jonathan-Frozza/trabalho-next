import Link from "next/link";
import CardDestino from "../../components/CardDestino";
import Layout from "../../components/Layout";
import destinos from "../../data/destinos";

export default function Destinos() {
  return (
    <Layout>
      <h1>Destinos</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px" }}>
        {destinos.map((destino) => (
       <Link key={destino.id} href={`/destinos/${destino.id}`} legacyBehavior>
  <CardDestino destino={destino} />
</Link>

        ))}
      </div>
    </Layout>
  );
}
