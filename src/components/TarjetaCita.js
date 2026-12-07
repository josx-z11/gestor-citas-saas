import { Calendar, Clock, User, Trash2, CheckCircle, Scissors, Phone, MessageCircle } from "lucide-react";

export default function TarjetaCita({ cita, onWhatsApp, onCambiarEstado, onEliminar }) {
  const esConfirmada = cita.estado === "Confirmada";

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <div className="flex items-center gap-2 flex-wrap">
          <User className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-900">{cita.cliente}</span>
          <span
            className={
              esConfirmada
                ? "text-xs px-2.5 py-0.5 rounded-full font-medium bg-emerald-100 text-emerald-700"
                : "text-xs px-2.5 py-0.5 rounded-full font-medium bg-amber-100 text-amber-700"
            }
          >
            {cita.estado}
          </span>
        </div>

        <p className="text-sm text-slate-600 flex items-center gap-2">
          <Scissors className="w-4 h-4 text-blue-500" />
          {cita.servicio}
        </p>

        <div className="flex items-center gap-4 text-xs text-slate-500 pt-1 flex-wrap">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {cita.fecha}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {cita.hora}
          </span>
          {cita.telefono && (
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" />
              {cita.telefono}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-center">
        <button
          onClick={() => onWhatsApp(cita)}
          title="Enviar confirmación por WhatsApp"
          className="p-2 text-green-600 hover:bg-green-50 rounded-lg border border-slate-200 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
        <button
          onClick={() => onCambiarEstado(cita.id, cita.estado)}
          title="Cambiar estado"
          className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg border border-slate-200 transition-colors"
        >
          <CheckCircle className="w-5 h-5" />
        </button>
        <button
          onClick={() => onEliminar(cita.id)}
          title="Eliminar cita"
          className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg border border-slate-200 transition-colors"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
