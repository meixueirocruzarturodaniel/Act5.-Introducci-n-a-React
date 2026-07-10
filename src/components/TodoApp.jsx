import React from 'react';
const HeaderSimple = () => {
return (
<header className="dev-header">
<h2>CONTADOR INSANO</h2>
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
export { HeaderSimple, InfoProps, HistoryList };