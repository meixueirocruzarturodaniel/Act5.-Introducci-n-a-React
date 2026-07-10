import React, { useState } from 'react';
import './App.css';
const HeaderSimple = () => {
return (
<header className="dev-header">
<h2>DEVIANT-COUNTER</h2>
<p>Panel de Control v1.0.0</p>
</header>
);
};
const InfoProps = (props) => {
return (
<div className="dev-props-card">
<h3>Estadísticas del Contador</h3>
<p>Valor Actual: <span className="highlight">{props.valor}</span></p>
<p>Estado del Historial: {props.totalRegistros} guardados</p>
</div>
);
};
const HistoryList = ({ registros }) => {
return (
<div className="dev-history">
<h3>Historial de Registros</h3>
{registros.length === 0 ? (
<p className="empty-text">No hay registros guardados en la sesión.</p>
) : (
<ul>
{registros.map((reg) => (
<li key={reg.id} className="history-item">
<span>ID: #{reg.id}</span>
<strong>Valor: {reg.valor}</strong>
<small>{reg.hora}</small>
</li>
))}
</ul>
)}
</div>
);
};
function App() {
const [contador, setContador] = useState(0);
const [registros, setRegistros] = useState([]);
const incrementar = () => {
setContador(contador + 1);
};
const decrementar = () => {
setContador(contador - 1);
};
const resetear = () => {
setContador(0);
};
const guardarRegistro = () => {
const nuevoRegistro = {
id: registros.length + 1,
valor: contador,
hora: new Date().toLocaleTimeString()
};
setRegistros([nuevoRegistro, ...registros]);
};
return (
<div className="dev-app-container">
<HeaderSimple />
<main className="dev-main">
<div className="counter-display">
<h1>{contador}</h1>
</div>
<div className="button-group">
<button onClick={decrementar} className="btn-dev secondary">-</button>
<button onClick={resetear} className="btn-dev danger">RESET</button>
<button onClick={incrementar} className="btn-dev primary">+</button>
</div>
<div className="action-group">
<button onClick={guardarRegistro} className="btn-dev action">GUARDAR EN HISTORIAL</button>
</div>
<InfoProps valor={contador} totalRegistros={registros.length} />
<HistoryList registros={registros} />
</main>
</div>
);
}
export default App;