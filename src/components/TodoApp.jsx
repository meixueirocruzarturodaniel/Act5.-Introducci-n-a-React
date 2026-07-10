import { useState } from "react";

function TodoApp() {
    // 1. Creamos el arreglo de notas con sus identificadores únicos
    const notass = [
        {
            id: crypto.randomUUID(),
            text: "Soy la nota 1",
        },
        {
            id: crypto.randomUUID(),
            text: "Soy la nota 2",
        },
    ];

    // 2. Inicializamos el estado de React con ese arreglo
    const [notas, setNotas] = useState(notass);

    // (props) | (propsCompoente)
    // { notasApp }
    // const { notasApp } = props

    // 3. El bloque de renderizado (lo que se ve en pantalla)
    return (
        <>
            <h1>Notas</h1>
            <ul>
                {/* Corregimos el [0] repetido para que muestre la nota 1 y la nota 2 */}
                <li>{notas[0].text}</li>
                <li>{notas[1].text}</li>
            </ul>
        </>
    );
}

export default TodoApp;