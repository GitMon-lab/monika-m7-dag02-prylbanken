// Steg 7 · App sätter ihop allt.
// UPPGIFT: Returnera <Layout> som innehåller

//   - <Prylar prylar={prylar} />
//   - <Card rubrik="Så funkar det"> med en <ol> och tre <li>:
//       "Hitta en pryl hos en granne." / "Tryck på Låna." / "Hämta, använd och lämna tillbaka."

// Tips: importera Layout, Prylar, Card och prylar (från ./data/prylar.ts).

import Prylar from './components/Prylar' //Prylar är react komponent som ritar gränsnittet
//default export funktion då utan måsvingar

import { prylar } from './data/prylar' //listan med object, sjäva datan, objekt mer verktyg skickar in datat i propen
import Layout from './components/Layout'
import Card from './components/Card'

export default function App() {
    //return <div>App kommer här</div>;

    return (
        <Layout>
            <Prylar prylar={prylar} />
            <Card rubrik="Så funkar det">
                <ol>
                    <li>Hitta en pryl hos en granne.</li>
                    <li>Tryck på Låna.</li>
                    <li>Hämta, använd och lämna tillbaka.</li>
                </ol>
            </Card>
        </Layout>
    )
}
