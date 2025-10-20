import { useEffect, useState } from "react";
import type { Mantenimiento } from "./Interfaces";


const Mantenimientos_API = "https://68db19e123ebc87faa31ffd7.mockapi.io/mantenimiento";

const Mantenimientos = () => {
  const [mantenimientos, setMantenimientos] = useState<Mantenimiento[]>([]);
  const [nuevoMantenimiento, setNuevoMantenimiento] = useState({
    tipo: "",
    fechaRealizado: "",
    kmActual: "",
    vehiculoId: ""
  });
  const [mostrarLista, setMostrarLista] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("");


  useEffect(() => {
    fetch(Mantenimientos_API)
      .then(res => res.json())
      .then(data => setMantenimientos(data))
      .catch(err => console.error("Error al obtener mantenimientos:", err));
  }, []);

  const mostrarMensaje = (texto: string, tipo: string) => {
    setMensaje(texto);
    setTipoMensaje(tipo);
    setTimeout(() => {
      setMensaje("");
      setTipoMensaje("");
    }, 3000);
  };

  // Manejar cambios en el formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNuevoMantenimiento({ ...nuevoMantenimiento, [e.target.name]: e.target.value });
  };

  // Agregar mantenimiento
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !nuevoMantenimiento.tipo.trim() ||
      !nuevoMantenimiento.fechaRealizado.trim() ||
      !nuevoMantenimiento.kmActual.trim() ||
      !nuevoMantenimiento.vehiculoId.trim()
    ) {
      mostrarMensaje("Por favor, completá todos los campos", "error");
      return;
    }

    try {
      const response = await fetch("https://68db19e123ebc87faa31ffd7.mockapi.io/mantenimiento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoMantenimiento),
      })
      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }

      const data = await response.json();
      setMantenimientos(prevMantenimientos => [...prevMantenimientos, data]); // Actualizar estado con el nuevo vehículo
      setNuevoMantenimiento({ tipo: "", fechaRealizado: "", kmActual: "", vehiculoId: "" }); // Resetear formulario

      mostrarMensaje("Mantenimiento agregado con éxito", "exito");
    } catch (err){
      console.error("Error al agregar mantenimiento:", err);
      mostrarMensaje("Hubo un error al agregar el mantenimiento", "error");
    }
  };


  return (
    <main>
      <div className="formContainer">
        <h2>Mantenimientos</h2>

      <form onSubmit={handleSubmit}>
        <input name="tipo" placeholder="Tipo de mantenimiento" value={nuevoMantenimiento.tipo} onChange={handleChange} />
        <input name="fechaRealizado" placeholder="Fecha" value={nuevoMantenimiento.fechaRealizado} onChange={handleChange} />
        <input name="kmActual" placeholder="kilometraje" value={nuevoMantenimiento.kmActual} onChange={handleChange} />
        <input name="vehiculoId" placeholder="ID Vehículo" value={nuevoMantenimiento.vehiculoId} onChange={handleChange} />
        {mensaje && <p className={`alerta ${tipoMensaje}`}>{mensaje}</p>}

        <button type="submit">Agregar Mantenimiento</button>
      </form>


    <div>
      <h3>Historial de mantenimientos</h3>

      {/* BOTÓN PARA MOSTRAR/OCULTAR MANTENIMIENTOS */}
      <button onClick={() => setMostrarLista(!mostrarLista)}>
        {mostrarLista ? "Ocultar Mantenimientos" : "Mostrar Mantenimientos"}
      </button>
      {mostrarLista && (
        <>
          {mantenimientos.length === 0 ? (
            <p>No hay mantenimientos registrados</p>
          ) : (
            <ul>
              {mantenimientos.map((m) => (
                <li key={m.id}>
                  {`Mantenimiento: ${m.tipo}`} {m.fechaRealizado ? `- Fecha: ${m.fechaRealizado}` : ''} 
                  {m.kmActual ? ` - Kilometros: ${m.kmActual}.` : ''}
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      
    </div>
    </div>
    </main>
  );
}

export default Mantenimientos;
