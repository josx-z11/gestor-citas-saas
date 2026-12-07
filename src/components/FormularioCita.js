import { useState } from "react";
import { Plus, AlertCircle, Loader2 } from "lucide-react";

export default function FormularioCita({ onCitaCreada }) {
  const [cliente, setCliente] = useState("");
  const [telefono, setTelefono] = useState("");
  const [servicio, setServicio] = useState("Corte Clásico + Barba");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [errorMensaje, setErrorMensaje] = useState("");

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setErrorMensaje("");
    setEnviando(true);

    try {
      const res = await fetch("/api/citas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cliente, telefono, servicio, fecha, hora }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMensaje(data.error || "No se pudo agendar la cita");
        setEnviando(false);
        return;
      }

      onCitaCreada(data);
      setCliente("");
      setTelefono("");
      setFecha("");
      setHora("");
    } catch (error) {
      setErrorMensaje("Error de conexión con el servidor");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-fit">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Plus className="w-5 h-5 text-blue-600" />
        Nueva Reserva
      </h2>

      {errorMensaje && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg flex items-start gap-2">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{errorMensaje}</span>
        </div>
      )}

      <form onSubmit={manejarEnvio} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nombre del Cliente</label>
          <input
            type="text"
            required
            placeholder="Ej. Carlos Mendoza"
            value={cliente}
            onChange={(e) => setCliente(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">WhatsApp (Opcional)</label>
          <input
            type="tel"
            placeholder="Ej. 3124567890"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Servicio</label>
          <select
            value={servicio}
            onChange={(e) => setServicio(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="Corte Clásico + Barba">Corte Clásico + Barba</option>
            <option value="Asesoría Personalizada">Asesoría Personalizada</option>
            <option value="Mantenimiento General">Mantenimiento General</option>
            <option value="Consulta Especializada">Consulta Especializada</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Fecha</label>
            <input
              type="date"
              required
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Hora</label>
            <input
              type="time"
              required
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={enviando}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2.5 rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2"
        >
          {enviando ? <Loader2 className="w-5 h-5 animate-spin" /> : "Agendar Cita"}
        </button>
      </form>
    </section>
  );
}
