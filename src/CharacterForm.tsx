import { useState, type ChangeEvent, type CSSProperties } from "react"
import type { CharacterInterface } from "./CharacterInterface.tsx"

interface CharacterFormProps {
    pushCharacter: (character: CharacterInterface) => void
}

function CharacterForm(props: CharacterFormProps) {
    const { pushCharacter } = props;
    const [formData, setFormData] = useState<CharacterInterface>({
        name: "",
        race: "",
        class: "",
        level: 1,
        description: "",
        isPublic: true,
    });
    const [errors, setErrors] = useState<Partial<Record<keyof CharacterInterface, string>>>({});
    const errorStyle: CSSProperties = { textDecoration: "underline wavy red 1px" };

    function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const { name, value } = event.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    function validateForm(formData: CharacterInterface) {
        const errors: Partial<Record<keyof CharacterInterface, string>> = {};

        if (formData.name === undefined || formData.name.trim().length < 3 || formData.name.trim().length > 20) {
            errors.name = "Imie musi być podane i mieć od 3 do 20 znaków!!";
        }

        if (formData.race === "") {
            errors.race = "Rasa musi być podana!!";
        }

        if (formData.class === "") {
            errors.class = "Klasa musi być podana!!";
        }

        const level = Number(formData.level);
        if (!Number.isInteger(level) || level < 1 || level > 100) {
            errors.level = "Poziom musi być liczbą całkowitą i mieścić się w zakresie 1–100";
        }

        if (formData.description.length > 200) {
            errors.description = "Opis może zawierać maksymalnie 200 znaków";
        }

        return errors;
    }

    function resetFields() {
        setFormData({
            name: "",
            race: "",
            class: "",
            level: 1,
            description: "",
            isPublic: true,
        });
    }

    return (
        <>
            <form className="mb-4" onSubmit={(event) => {
                event.preventDefault();
                const validationErrors = validateForm(formData);
                if (Object.keys(validationErrors).length < 1) {
                    pushCharacter(formData);
                    resetFields();
                }
                setErrors(validationErrors);
            }}>
                <div className="mb-3 text-start">
                    <label htmlFor="name" className="form-label" style={errors.name ? errorStyle : undefined}>Imię: </label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    {errors.name && (
                        <p className="text-danger mt-1">
                            {errors.name}
                        </p>
                    )}
                </div>

                <div className="mb-3 text-start">
                    <label htmlFor="race" className="form-label" style={errors.race ? errorStyle : undefined}>Rasa: </label>
                    <select
                        className="form-select"
                        id="race"
                        name="race"
                        value={formData.race}
                        onChange={handleChange}>
                        <option value="">Wybierz opcję</option>
                        <option value="Człowiek">Człowiek</option>
                        <option value="Elf">Elf</option>
                        <option value="Krasnolud">Krasnolud</option>
                        <option value="Ork">Ork</option>
                    </select>
                    {errors.race && (
                        <p className="text-danger mt-1">
                            {errors.race}
                        </p>
                    )}
                </div>

                <div className="mb-3 text-start">
                    <label htmlFor="class" className="form-label" style={errors.class ? errorStyle : undefined}>Klasa: </label>
                    <select
                        className="form-select"
                        id="class"
                        name="class"
                        value={formData.class}
                        onChange={handleChange}>
                        <option value="">Wybierz opcję</option>
                        <option value="Wojownik">Wojownik</option>
                        <option value="Mag">Mag</option>
                        <option value="Łucznik">Łucznik</option>
                    </select>
                    {errors.class && (
                        <p className="text-danger mt-1">
                            {errors.class}
                        </p>
                    )}
                </div>

                <div className="mb-3 text-start">
                    <label htmlFor="level" className="form-label" style={errors.level ? errorStyle : undefined}>Poziom: </label>
                    <input
                        type="number"
                        className="form-control"
                        id="level"
                        name="level"
                        value={formData.level}
                        onChange={handleChange}
                    />
                    {errors.level && (
                        <p className="text-danger mt-1">
                            {errors.level}
                        </p>
                    )}
                </div>

                <div className="mb-3 text-start">
                    <label htmlFor="description" className="form-label" style={errors.description ? errorStyle : undefined}>Opis ({formData.description.length}/200): </label>
                    <textarea
                        className="form-control"
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                    ></textarea>
                    {errors.description && (
                        <p className="text-danger mt-1">
                            {errors.description}
                        </p>
                    )}
                </div>

                <div className="form-check mb-3 text-start">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        id="publicCharacter"
                        name="publicCharacter"
                        checked={formData.isPublic}
                        onChange={(event) => {
                            setFormData(prev => ({
                                ...prev,
                                isPublic: event.target.checked
                            }))
                        }}
                    />
                    <label htmlFor="publicCharacter" className="form-check-label" style={errors.isPublic ? errorStyle : undefined}>
                        Postać publiczna
                    </label>
                </div>

                <button type="button" className="btn btn-danger" onClick={() => resetFields()}>
                    Wyczyść formularz
                </button>
                <button type="submit" className="btn btn-primary">
                    Utwórz postać
                </button>
            </form>
        </>
    )
}

export default CharacterForm
