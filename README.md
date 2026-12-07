# AgendaPro SaaS — Sistema de Gestión de Citas y Reservas

Aplicación web **Fullstack** desarrollada para que negocios de servicios administren sus agendas, eviten cruces de horarios y envíen confirmaciones automáticas a sus clientes por WhatsApp.

 **Demo en vivo:** [https://gestor-citas-saas.vercel.app](https://gestor-citas-saas-a96u.vercel.app/)

---

###  Funcionalidades Clave
* **Persistencia Real en PostgreSQL:** Operaciones CRUD completas (`GET`, `POST`, `PATCH`, `DELETE`) mediante una API REST construida con Next.js App Router y Supabase.
* **Validación de Reglas de Negocio:** Prevención automática de reservas duplicadas en la misma fecha y hora (`HTTP 409 Conflict`).
* **Integración con WhatsApp:** Generación dinámica de enlaces con mensaje de confirmación prellenado para el cliente.
* **Arquitectura Modular:** Componentes reutilizables (`FormularioCita`, `TarjetaCita`) y diseño responsivo con Tailwind CSS.

---

###  Stack Tecnológico
* **Frontend:** Next.js 14 (App Router), React, Tailwind CSS, Lucide Icons
* **Backend:** Next.js Route Handlers (API REST)
* **Base de Datos:** PostgreSQL (Supabase)
* **Despliegue:** Vercel + GitHub

---

###  Autor
**José Rafael Zúñiga Ruiz** Desarrollador de Software Popayán, Cauca, Colombia
