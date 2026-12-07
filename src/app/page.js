"use client";

import { useState, useEffect } from "react";
import { Calendar, Clock, User, Plus, Trash2, CheckCircle, Scissors, Phone, MessageCircle, AlertCircle, Loader2 } from "lucide-react";

export default function Home() {
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [errorMensaje, setErrorMensaje] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("Todas");

  const [cliente, setCliente] = useState("");
  const [telefono, setTelefono] = useState("");
  const [servicio, setServicio] = useState("Corte Clásico + Barba");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");

  useEffect(() => {
    cargarCitas();
  }, []);

  const cargarCitas = async () => {
    try {
      setCargando(true);
      const res = await fetch("/api/citas");
      const data = await res.json();
      if (Array.isArray(data)) {
        setCitas(data);
      }
    } catch (error) {
      console.error("Error cargando citas:", error);
    } finally {
      setCargando(false);
    }
  };

  const agendarCita = async (e) => {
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

      setCitas([...citas, data]);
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

  const cambiarEstado = async (id, estadoActual) => {
    const nuevoEstado = estadoActual === "Pendiente" ? "Confirmada" : "Pendiente";
    
    const res = await fetch("/api/citas", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, estado: nuevoEstado }),
    });

    if (res.ok) {
      setCitas(
        citas.map((cita) =>
          cita.id === id ? { ...cita, estado: nuevoEstado } : cita
        )
      );
    }
  };

  const eliminarCita = async (id) => {
    const res = await fetch(`/api/citas?id=${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setCitas(citas.filter((cita) => cita.id !== id));
    }
  };

  const enviarWhatsApp = (cita) => {
    const numeroLimpio = cita.telefono ? cita.telefono.replace(/\D/g, "") : "";
    const mensaje = `Hola ${cita.cliente}, te confirmamos tu cita para *${cita.servicio}* el día *${cita.fecha}* a las *${cita.hora}*. ¡Te esperamos en AgendaPro!`;
    const url = numeroLimpio
      ? `https://wa.me{numeroLimpio}?text=${encodeURIComponent(mensaje)}`
      : `https://wa.me{encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  const citasFiltradas = citas.filter((cita) => {
    if (filtroEstado === "Todas") return true;
    return cita.estado === filtroEstado;
  });

  return (
    <main className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto">
      <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">AgendaPro SaaS</h1>
          <p className="text-slate-500 mt-1">Sistema Fullstack conectado a PostgreSQL</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 block">Total Citas</span>
            <span className="text-xl font-bold text-blue-600">{citas.length}</span>
          </div>
          <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 block">Confirmadas</span>
            <span className="text-xl font-bold text-emerald-600">
              {citas.filter((c) => c.estado === "Confirmada").length}
            </span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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

          <form onSubmit={agendarCita} className="space-y-4">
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

        <section className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-slate-800">Agenda Programada</h2>
            <div className="flex gap-2">
              {["Todas", "Pendiente", "Confirmada"].map((estado) => (
                <button
                  key={estado}
                  onClick={() => setFiltroEstado(estado)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    filtroEstado === estado
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {estado}
                </button>
              ))}
            </div>
          </div>

          {cargando ? (
            <div className="bg-white p-8 rounded-xl border border-slate-200 flex items-center justify-center gap-2 text-slate-500">
              <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
              <span>Cargando citas desde la base de datos...</span>
            </div>
          ) : citasFiltradas.length === 0 ? (
            <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-slate-500">
              No hay citas en esta vista.
            </div>
          ) : (
            citasFiltradas.map((cita) => (
              <div
                key={cita.id}
                className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
{cita.cliente}
<span
className={text-xs px-2.5 py-0.5 rounded-full font-medium ${ cita.estado === "Confirmada" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700" }}
>
{cita.estado}

{cita.servicio}
{cita.fecha}



{cita.hora}

{cita.telefono && (


{cita.telefono}

)}

<button
onClick={() => enviarWhatsApp(cita)}
title="Enviar confirmación por WhatsApp"
className="p-2 text-green-600 hover:bg-green-50 rounded-lg border border-slate-200 transition-colors"
>


<button
onClick={() => cambiarEstado(cita.id, cita.estado)}
title="Cambiar estado"
className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg border border-slate-200 transition-colors"
>


<button
onClick={() => eliminarCita(cita.id)}
title="Eliminar cita"
className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg border border-slate-200 transition-colors"
>




))
)}


);
}
