import { useState } from "react";
import CharacterForm from "./CharacterForm";
import type { CharacterInterface } from "./CharacterInterface";
import CharacterCard from "./CharacterCard";

function App() {
    const [characters, setCharacters] = useState<CharacterInterface[]>([]);

    function pushCharacter(character: CharacterInterface) {
        setCharacters(prev => [
            ...prev,
            { ...character }
        ])
    }

    const cards = characters.map((character, index) => {
        return <CharacterCard key={index} character={character} />
    })

    return (
        <>
            <CharacterForm pushCharacter={pushCharacter} />
            {cards}
        </>
    );
}

export default App
