"use client";

import type { ComponentType } from "react";
import { BarApp } from "./BarApp";
import { Frete } from "./Frete";
import { Gestao } from "./Gestao";
import { Monitor } from "./Monitor";
import { PrismaX } from "./PrismaX";
import { Studio } from "./Studio";
import { Tanktoons } from "./Tanktoons";
import { Truco } from "./Truco";

const demos: Record<string, ComponentType> = {
  "monitor-de-viagens": Monitor,
  "gestao-para-restaurante": Gestao,
  tanktoons: Tanktoons,
  "studio-de-conteudo": Studio,
  prismax: PrismaX,
  "app-para-bar": BarApp,
  "calculadora-de-frete": Frete,
  "marcador-de-truco": Truco,
};

export function ProjectDemo({ id }: { id: string }) {
  const Demo = demos[id];
  return Demo ? <Demo /> : null;
}
