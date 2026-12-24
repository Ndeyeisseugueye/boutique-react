import { Entete } from "./components/Entete";
// import { CarteProduit } from "./components/CarteProduit";
import { catalogue } from "./catalogue";
import { Catalogue } from "./components/Catalogue.tsx";
catalogue
function App() {
    return (
        <>
            <Entete nombreArticles={0} />
            <main className="page">
            <section>
            <Catalogue produits={catalogue} />
            </section>
            <aside className="panier">
            <h2>Mon panier</h2>
            </aside>
            </main>
        </>
        
    )
}
export default App;