import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue";
function App() {
 return (
    <>
    <Entete nombreArticles={0}/>
    <Catalogue produits={catalogue}/>
    </>);
}
export default App;
