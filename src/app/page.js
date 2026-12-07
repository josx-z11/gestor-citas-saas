"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import TarjetaCita from "@/components/TarjetaCita";
import FormularioCita from "@/components/FormularioCita";

export default function Home() {
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [filtroEstado, setFiltroEstado] = useState("Todas");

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

  const agregarCitaLista = (nuevaCita) => {
    setCitas([...citas, nuevaCita]);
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
    const res = await fetch("/api/citas?id=" + id, {
      method: "DELETE",
    });

    if (res.ok) {
      setCitas(citas.filter((cita) => cita.id !== id));
    }
  };

  const enviarWhatsApp = (cita) => {
    const numeroLimpio = cita.telefono ? cita.telefono.replace(/\D/g, "") : "";
    const mensaje = "Hola " + cita.cliente + ", te confirmamos tu cita para *" + cita.servicio + "* el día *" + cita.fecha + "* a las *" + cita.hora + "*. ¡Te esperamos en AgendaPro!";
    const url = numeroLimpio
  ? "https://wa.me/57" + numeroLimpio + "?text=" + encodeURIComponent(mensaje)
  : "https://wa.me/?text=" + encodeURIComponent(mensaje);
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
        <FormularioCita onCitaCreada={agregarCitaLista} />

        <section className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-slate-800">Agenda Programada</h2>
            <div className="flex gap-2">
              {["Todas", "Pendiente", "Confirmada"].map((estado) => (
                <button
                  key={estado}
                  onClick={() => setFiltroEstado(estado)}
                  className={
                    filtroEstado === estado
                      ? "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors bg-slate-900 text-white"
                      : "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                  }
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
              <TarjetaCita
                key={cita.id}
                cita={cita}
                onWhatsApp={enviarWhatsApp}
                onCambiarEstado={cambiarEstado}
                onEliminar={eliminarCita}
              />
            ))
          )}
        </section>
      </div>
    </main>
  );
}
