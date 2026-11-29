import type { CharacterInterface } from "./CharacterInterface"

interface CharacterCardProps {
    character: CharacterInterface
}

function CharacterCard(props: CharacterCardProps) {
    const { character } = props;

    return (
        <div className="card mb-3 text-start">
            <div className="card-body">
                <h4 className="card-title">{character.name}</h4>
                <h5 className="card-subtitle mb-2 text-muted">{character.race} - {character.class}</h5>
                <p className="card-text">
                    <strong>Poziom:</strong> {character.level}
                </p>
                <p className="card-text">{character.description}</p>
                <p className="card-text">
                    <small className="text-muted">{character.isPublic ? "Postać publiczna" : "Postać prywatna"}</small>
                </p>
            </div>
        </div>
    )
}

export default CharacterCard
