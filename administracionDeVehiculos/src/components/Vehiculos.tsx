import { useEffect, useState } from "react";
import type { Vehiculo } from "./Interfaces";
import IconSearch from "./icons/IconSearch";

const API_Vehiculos = "https://68db19e123ebc87faa31ffd7.mockapi.io/Vehiculo";

const Vehiculos = () => {
  
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([]);
  const [nuevoVehiculo, setNuevoVehiculo] = useState({
      marca: "",
      modelo: "",
      anio: "",
      patente: ""
  });
  const [mostrarLista, setMostrarLista] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("");



  useEffect(() => {
    fetch(API_Vehiculos)
      .then((res) => res.json())
      .then((data: Vehiculo[]) => setVehiculos(data))
      .catch((err) => console.error("Error al obtenervehiculos:", err));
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
    setNuevoVehiculo({ ...nuevoVehiculo, [e.target.name]: e.target.value });
  };

  // Agregar nuevo vehículo
  const agregarVehiculo = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !nuevoVehiculo.marca.trim() ||
      !nuevoVehiculo.modelo.trim() ||
      !nuevoVehiculo.anio.trim() ||
      !nuevoVehiculo.patente.trim()
    ) {
      mostrarMensaje("Por favor, completá todos los campos", "error");
      return;
    }
    // Verificar si el vehículo ya existe
    const existe = vehiculos.some(
      (v) =>
        v.marca.toLowerCase() === nuevoVehiculo.marca.toLowerCase() &&
        v.modelo.toLowerCase() === nuevoVehiculo.modelo.toLowerCase() &&
        v.anio.toString() === nuevoVehiculo.anio.toString() &&
        v.patente.toLowerCase() === nuevoVehiculo.patente.toLowerCase()
    );

    if (existe) {
      mostrarMensaje("El vehículo ya existe", "error");
      return;
    }

    try{
      const response = await fetch("https://68db19e123ebc87faa31ffd7.mockapi.io/Vehiculo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoVehiculo),
      })
      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }

    const data = await response.json();
    setVehiculos(prevVehiculos => [...prevVehiculos, data]); // Actualizar estado con el nuevo vehículo
    setNuevoVehiculo({ marca: "", modelo: "", anio: "", patente: "" }); // Resetear formulario

    setMensaje("Vehículo agregado correctamente ");
    setTipoMensaje("exito");

    }catch (error) {
      console.error("Error al agregar vehículo:", error);
      mostrarMensaje("Hubo un error al agregar el vehículo", "error");
    }
  }


  //Filtrar vehiculos por busqueda
  const filtrarVehiculo = vehiculos.filter(v =>
    v.marca.toLowerCase().includes(busqueda.toLowerCase()) ||
    v.patente.toLowerCase().includes(busqueda.toLowerCase())
  );

  
  return (
    <main>
       <div>
      <div className="formContainer">
        <h2>Vehículos</h2>

        <form onSubmit={agregarVehiculo}>
          <div className="formGroup">
          <input name="marca" placeholder="Marca" value={nuevoVehiculo.marca} onChange={handleChange} />
          </div>
          <div className="formGroup">
          <input name="modelo" placeholder="Modelo" value={nuevoVehiculo.modelo} onChange={handleChange} />
          </div>
          <div className="formGroup">
          <input name="anio" placeholder="Año" value={nuevoVehiculo.anio} onChange={handleChange} />
          </div>
          <div className="formGroup">
          <input name="patente" placeholder="Patente" value={nuevoVehiculo.patente} onChange={handleChange} />
          </div>
          {mensaje && <p className={`alerta ${tipoMensaje}`}>{mensaje}</p>}

          <button type="submit">Agregar Vehículo</button>
        </form>


      {/* BUSCADOR Y BOTÓN MOSTRAR */}
      <div>
        <div className="buscador">
          <input
            type="text"
            placeholder="Buscar por marca o patente... " 
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <div className="input-icon">
            <IconSearch/>
          </div>
        </div>
        <div>
          <button onClick={() => setMostrarLista(!mostrarLista)}>
            {mostrarLista ? "Ocultar Lista" : "Mostrar Lista"}
          </button>
        </div>
      </div>

      {/* LISTA DE VEHÍCULOS */}
      {mostrarLista && (
        <ul>
          {filtrarVehiculo.length > 0 ? (
            filtrarVehiculo.map(v => (
              <li key={v.id}>
                {v.marca} {v.modelo} {v.anio ? 
                `(${v.anio})` : ''} {v.patente ? ` - Patente: ${v.patente}` : ''} 
              </li>
            ))
          ) : (
            <p>No se encontraron vehículos</p>
          )}
        </ul>
      )}
    </div>
    </div>
    </main>
  );
}


export default Vehiculos;

