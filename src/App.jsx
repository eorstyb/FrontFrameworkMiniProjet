import { useState } from 'react'
import './App.css'

function App() {
    const blagues = [
        { setup: "Pourquoi les dev confondent toujours Noël et Halloween ?", réponse: "Parce que OCT 31 = DEC 25" },
        { setup: "Quel est l'animal préféré des développeurs ?", réponse: "Le Python" },
        { setup: "Un développeur ne descend pas du métro...", réponse: "Il libère la RAM." },
        { setup: "Pourquoi le codeur a-t-il quitté son job ?", réponse: "Parce qu'il n'avait pas de 'class'."},
        { setup: "Il y a 10 types de gens dans le monde.", réponse: "Ceux qui parlent binaire, et les autres."},
        { setup: "C'est l'histoire d'un administrateur qui configure ses variables d'environnement, et là", réponse: "......... PATH le chemin !"},

    ];

    const [index, setIndex] = useState(0);

    const changerBlague = () => {
        let nouveauRandom;
        do {
            nouveauRandom = Math.floor(Math.random() * blagues.length);
        } while (nouveauRandom === index);

        setIndex(nouveauRandom);
        console.log("Nouvelle blague chargée !");
    }

    return (
        <div className="container">
            <div className="card">
                <h1>Dev Jokes</h1>

                <div className="joke-box">
                    <p className="setup">{blagues[index].setup}</p>
                    <p className="punchline">{blagues[index].réponse}</p>
                </div>
                <button onClick={changerBlague}>
                    Blague Suivante ➡️
                </button>
            </div>
        </div>
    )
}

export default App