import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [tiempo, setTiempo] = useState(0);
  const [activo, setActivo] = useState(false);
  const [pausado, setPausado] = useState(false);
  const [vueltas, setVueltas] = useState([]);

  const intervaloRef = useRef(null);

  const formatearTiempo = (ms) => {
    const minutos = Math.floor(ms / 60000);
    const segundos = Math.floor((ms % 60000) / 1000);
    const centesimas = Math.floor((ms % 1000) / 10);
    return `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}.${String(centesimas).padStart(2, '0')}`;
  };

  const iniciar = () => {
    setActivo(true);
    setPausado(false);
    const inicio = Date.now() - tiempo;
    intervaloRef.current = setInterval(() => {
      setTiempo(Date.now() - inicio);
    }, 10);
  };

  const detener = () => {
    clearInterval(intervaloRef.current);
    setPausado(true);
  };

  const reanudar = () => iniciar();

  const resetear = () => {
    clearInterval(intervaloRef.current);
    setActivo(false);
    setPausado(false);
    setTiempo(0);
    setVueltas([]);
  };

  const marcarVuelta = () => setVueltas([...vueltas, tiempo]);

  return (
    <div className="contenedor">
      <h1 className="tiempo-principal">{formatearTiempo(tiempo)}</h1>

      <div className="botones">
        {!activo && (
          <>
            <button className="btn parcial" disabled>Parcial</button>
            <button className="btn iniciar" onClick={iniciar}>Iniciar</button>
          </>
        )}

        {activo && !pausado && (
          <>
            <button className="btn parcial" onClick={marcarVuelta}>Parcial</button>
            <button className="btn detener" onClick={detener}>Det.</button>
          </>
        )}

        {activo && pausado && (
          <>
            <button className="btn resetear" onClick={resetear}>Restablecer</button>
            <button className="btn iniciar" onClick={reanudar}>Reanudar</button>
          </>
        )}
      </div>

      {vueltas.length > 0 && (
        <div className="vueltas">
          <table>
            <thead>
              <tr>
                <th>Vuelta</th>
                <th>Tiempo parcial</th>
              </tr>
            </thead>
            <tbody>
              {vueltas.map((v, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{formatearTiempo(v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;
