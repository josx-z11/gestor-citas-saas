import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("citas")
    .select("*")
    .order("fecha", { ascending: true })
    .order("hora", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request) {
  const body = await request.json();
  const { cliente, telefono, servicio, fecha, hora } = body;

  if (!cliente || !servicio || !fecha || !hora) {
    return NextResponse.json(
      { error: "Todos los campos obligatorios deben estar llenos" },
      { status: 400 }
    );
  }

  const { data: citaExistente } = await supabase
    .from("citas")
    .select("id")
    .eq("fecha", fecha)
    .eq("hora", hora)
    .maybeSingle();

  if (citaExistente) {
    return NextResponse.json(
      { error: "Ya existe una cita agendada en esa misma fecha y hora." },
      { status: 409 }
    );
  }

  const { data, error } = await supabase
    .from("citas")
    .insert([{ cliente, telefono, servicio, fecha, hora, estado: "Pendiente" }])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}

export async function PATCH(request) {
  const { id, estado } = await request.json();

  const { data, error } = await supabase
    .from("citas")
    .update({ estado })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  const { error } = await supabase.from("citas").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ mensaje: "Cita eliminada correctamente" });
}
