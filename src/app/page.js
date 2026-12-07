"use client";

import { useState } from "react";
import { Calendar, Clock, User, Plus, Trash2, CheckCircle, Scissors } from "lucide-react";

export default function Home() {
  const [citas, setCitas] = useState([
    { id: 1, cliente: "Andrés Felipe Gómez", servicio: "Corte Clásico + Barba", fecha: "2026-12-07", hora: "10:00", estado: "Confirmada" },
    { id: 2, cliente: "Mariana Torres", servicio: "Asesoría Personalizada", fecha: "2026-12-07", hora: "11:30", estado: "Pendiente" },
  ]);

  const [cliente, setCliente] = useState("");
  const [servicio, setServicio] = useState("Corte Clásico + Barba");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");

  const agendarCita = (e) => {
    e.preventDefault();
    if (!cliente || !fecha || !hora) return;

    const nuevaCita = {
      id: Date.now(),
      cliente,
      servicio,
      fecha,
      hora,
      estado: "Pendiente",
    };

    setCitas([nuevaCita, ...citas]);
    setCliente("");
    setFecha("");
    setHora("");
  };

  const cambiarEstado = (id) => {
    setCitas(
      citas.map((cita) =>
        cita.id === id
          ? { ...cita, estado: cita.estado === "Pendiente" ? "Confirmada" : "Pendiente" }
          : cita
      )
    );
  };

  const eliminarCita = (id) => {
    setCitas(citas.filter((cita) => cita.id !== id));
  };

  return (
    <main className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto">
      <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">AgendaPro SaaS</h1>
          <p className="text-slate-500 mt-1">Panel de control de citas y atención al cliente</p>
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
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors shadow-sm"
            >
              Agendar Cita
            </button>
          </form>
        </section>

        <section className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-slate-800">Agenda Programada</h2>
          {citas.length === 0 ? (
            <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-slate-500">
              No hay citas programadas. Crea la primera desde el formulario.
            </div>
          ) : (
            citas.map((cita) => (
              <div
                key={cita.id}
                className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-slate-400" />
                    <span className="font-semibold text-slate-900">{cita.cliente}</span>
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                        cita.estado === "Confirmada"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {cita.estado}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-blue-500" />
                    {cita.servicio}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {cita.fecha}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {cita.hora}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => cambiarEstado(cita.id)}
                    title="Cambiar estado"
                    className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg border border-slate-200 transition-colors"
                  >
                    <CheckCircle className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => eliminarCita(cita.id)}
                    title="Eliminar cita"
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg border border-slate-200 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </main>
  );
}
