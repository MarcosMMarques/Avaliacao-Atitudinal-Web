/**
 * Artefato 5 — Camada Mock com Consultas e Latência (src/lib/data/index.ts)
 *
 * Regras atendidas:
 * - listStudents e getStudent implementadas.
 * - Todas as funções são async e retornam Promise.
 * - Todas as funções possuem atraso simulado (delay) entre 500 e 1000 ms.
 * - O array MOCK_STUDENTS nunca é mutado nem retornado por referência (sempre copiado).
 * - getStudent retorna null quando não encontra o estudante.
 */

import type { Student } from "../../types/domain";
import { MOCK_STUDENTS } from "./students";

const MIN_LATENCY_MS = 500;
const MAX_LATENCY_MS = 1000;

/**
 * Simula a latência de rede entre 500 ms e 1000 ms para que a interface
 * exercite os estados de carregamento antes da integração com o banco.
 */
function simulateNetworkDelay(): Promise<void> {
  const delayMs =
    MIN_LATENCY_MS +
    Math.floor(Math.random() * (MAX_LATENCY_MS - MIN_LATENCY_MS + 1));
  return new Promise((resolve) => {
    setTimeout(resolve, delayMs);
  });
}

/**
 * Retorna uma cópia de todos os estudantes cadastrados na camada mock.
 */
export async function listStudents(): Promise<Student[]> {
  await simulateNetworkDelay();
  return [...MOCK_STUDENTS].map((student) => ({ ...student }));
}

/**
 * Busca um estudante pelo seu UUID.
 * Retorna uma cópia do estudante encontrado ou `null` caso não exista.
 */
export async function getStudent(id: string): Promise<Student | null> {
  await simulateNetworkDelay();
  const found = MOCK_STUDENTS.find((student) => student.id === id);
  if (!found) {
    return null;
  }
  return { ...found };
}
