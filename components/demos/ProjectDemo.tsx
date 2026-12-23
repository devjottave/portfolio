"use client";

import type { ComponentType } from "react";
import { Gestao } from "./Gestao";
import { Monitor } from "./Monitor";
import { Studio } from "./Studio";
import { Tanktoons } from "./Tanktoons";

const demos: Record<string, ComponentType> = {
  "monitor-de-viagens": Monitor,
  "gestao-para-restaurante": Gestao,
  tanktoons: Tanktoons,
  "studio-de-conteudo": Studio,
};

export function ProjectDemo({ id }: { id: string }) {
  const Demo = demos[id];
  return Demo ? <Demo /> : null;
}
