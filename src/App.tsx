import { Entete } from "./components/Entete";
// import { CarteProduit } from "./components/CarteProduit";
import { catalogue } from "./catalogue";
import { Catalogue } from "./components/Catalogue.tsx";
catalogue
function App() {
    return (
        <>
        <Entete nombreArticles={0} />
        <Catalogue produits={catalogue} />
        </>
        
    )
}
export default App;