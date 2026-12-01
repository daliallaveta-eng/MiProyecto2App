<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar class="courses-toolbar">
        <ion-title>Cursos y paralelos</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <main class="course-selector">
        <header class="page-intro">
          <span class="eyebrow">GESTIÓN ACADÉMICA</span>
        </header>

        <section class="add-course-card" aria-labelledby="add-course-title">
          <div class="add-course-header">
            <span class="add-course-icon" aria-hidden="true">+</span>
            <div class="add-course-copy">
              <span class="card-label">NUEVO REGISTRO</span>
              <h1 id="add-course-title">Nuevo curso</h1>
              <p>Agrega un curso para organizar los niveles y paralelos.</p>
            </div>
            <ion-button
              class="add-course-button"
              size="small"
              :aria-expanded="opcionesAbiertas"
              aria-controls="course-options"
              @click="opcionesAbiertas = !opcionesAbiertas"
            >
              {{ opcionesAbiertas ? 'Cerrar' : 'Adicionar curso' }}
            </ion-button>
          </div>

          <div v-if="opcionesAbiertas" id="course-options" class="course-options">
            <div class="option-group">
              <h2>Nivel</h2>
              <div class="option-buttons level-buttons">
                <ion-button
                  v-for="nivel in niveles"
                  :key="nivel.id"
                  class="choice-button"
                  :class="{ 'is-selected': nivelSeleccionado === nivel.id }"
                  :aria-pressed="nivelSeleccionado === nivel.id"
                  @click="seleccionarNivel(nivel.id)"
                >
                  {{ nivel.nombre }}
                </ion-button>
              </div>
            </div>

            <div class="option-group">
              <h2>Curso</h2>
              <div class="option-buttons grade-buttons">
                <ion-button
                  v-for="curso in cursos"
                  :key="curso"
                  class="choice-button"
                  :class="{ 'is-selected': cursoSeleccionado === curso }"
                  :aria-pressed="cursoSeleccionado === curso"
                  :disabled="!nivelSeleccionado"
                  @click="seleccionarCurso(curso)"
                >
                  {{ curso }}
                </ion-button>
              </div>
            </div>

            <div class="option-group">
              <h2>Paralelo</h2>
              <div class="option-buttons parallel-buttons">
                <ion-button
                  v-for="paralelo in paralelos"
                  :key="paralelo"
                  class="choice-button"
                  :class="{ 'is-selected': paraleloSeleccionado === paralelo }"
                  :aria-pressed="paraleloSeleccionado === paralelo"
                  :disabled="!cursoSeleccionado"
                  @click="seleccionarParalelo(paralelo)"
                >
                  {{ paralelo }}
                </ion-button>
              </div>
            </div>

            <p v-if="seleccionCompleta" class="selection-summary" aria-live="polite">
              {{ nombreNivel }} · {{ cursoSeleccionado }} · Paralelo {{ paraleloSeleccionado }}
            </p>
            <ion-button
              class="save-course-button"
              :disabled="!seleccionCompleta || cursoYaAgregado"
              @click="adicionarCurso"
            >
              {{ cursoYaAgregado ? 'Curso ya agregado' : 'Agregar selección' }}
            </ion-button>
          </div>
        </section>

        <section v-if="cursosAgregados.length" class="added-courses" aria-labelledby="added-courses-title">
          <div class="added-courses-heading">
            <h2 id="added-courses-title">Cursos agregados</h2>
            <span class="course-count">{{ cursosAgregados.length }}</span>
          </div>
          <article v-for="curso in cursosAgregados" :key="curso.id" class="added-course-card">
            <span class="added-course-icon" aria-hidden="true">✓</span>
            <div>
              <h3>{{ curso.nivelId === 'primaria' ? 'Primaria' : 'Secundaria' }} · {{ curso.curso }}</h3>
              <p>Paralelo {{ curso.paralelo }}</p>
            </div>
          </article>
        </section>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/vue';

defineOptions({ name: 'CursosPage' });

type NivelId = 'primaria' | 'secundaria';

interface CursoAgregado {
  id: number;
  nivelId: NivelId;
  curso: string;
  paralelo: string;
}

const niveles: { id: NivelId; nombre: string }[] = [
  { id: 'primaria', nombre: 'Primaria' },
  { id: 'secundaria', nombre: 'Secundaria' },
];
const cursosPorNivel: Record<NivelId, string[]> = {
  primaria: ['1ro', '2do', '3ro', '4to', '5to', '6to'],
  secundaria: ['1ro', '2do', '3ro', '4to', '5to', '6to'],
};
const paralelos = ['A', 'B', 'C', 'D'];

const opcionesAbiertas = ref(false);
const nivelSeleccionado = ref<NivelId | null>(null);
const cursoSeleccionado = ref('');
const paraleloSeleccionado = ref('');
const cursosAgregados = ref<CursoAgregado[]>([]);
let siguienteCursoId = 0;

const cursos = computed(() => (nivelSeleccionado.value ? cursosPorNivel[nivelSeleccionado.value] : []));
const nombreNivel = computed(() => niveles.find((nivel) => nivel.id === nivelSeleccionado.value)?.nombre ?? '');
const seleccionCompleta = computed(() =>
  Boolean(nivelSeleccionado.value && cursoSeleccionado.value && paraleloSeleccionado.value),
);
const cursoYaAgregado = computed(() =>
  cursosAgregados.value.some(
    (curso) =>
      curso.nivelId === nivelSeleccionado.value &&
      curso.curso === cursoSeleccionado.value &&
      curso.paralelo === paraleloSeleccionado.value,
  ),
);

function seleccionarNivel(nivel: NivelId) {
  nivelSeleccionado.value = nivel;
  cursoSeleccionado.value = '';
  paraleloSeleccionado.value = '';
}

function seleccionarCurso(curso: string) {
  cursoSeleccionado.value = curso;
  paraleloSeleccionado.value = '';
}

function seleccionarParalelo(paralelo: string) {
  paraleloSeleccionado.value = paralelo;
}

function adicionarCurso() {
  if (nivelSeleccionado.value && seleccionCompleta.value && !cursoYaAgregado.value) {
    cursosAgregados.value.push({
      id: ++siguienteCursoId,
      nivelId: nivelSeleccionado.value,
      curso: cursoSeleccionado.value,
      paralelo: paraleloSeleccionado.value,
    });
  }
}
</script>

<style scoped>
.courses-toolbar {
  --background: #4338ca;
  --color: #ffffff;
}

.courses-toolbar ion-title {
  font-weight: 700;
}

.course-selector {
  max-width: 860px;
  margin: 0 auto;
  padding: 18px 0 32px;
}

.page-intro {
  margin-bottom: 24px;
}

.eyebrow {
  color: #4f46e5;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.add-course-card {
  overflow: hidden;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  border: 1px solid #c7d2fe;
  border-radius: 14px;
  background: linear-gradient(120deg, #4338ca, #6d28d9);
  box-shadow: 0 8px 18px rgb(67 56 202 / 16%);
}

.add-course-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
}

.add-course-icon {
  display: grid;
  width: 40px;
  height: 40px;
  flex: 0 0 40px;
  place-items: center;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  background: rgb(255 255 255 / 14%);
  color: #ffffff;
  font-size: 1.4rem;
  font-weight: 400;
}

.add-course-copy {
  min-width: 0;
  flex: 1;
}

.card-label {
  color: #c7d2fe;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.add-course-copy h1 {
  margin: 3px 0;
  color: #ffffff;
  font-size: 1.05rem;
  font-weight: 700;
}

.add-course-copy p {
  margin: 0;
  color: rgb(255 255 255 / 82%);
  line-height: 1.5;
}

.add-course-button {
  flex-shrink: 0;
  margin: 0;
  --border-radius: 12px;
  --background: #ffffff;
  --background-hover: #eef2ff;
  --color: #4338ca;
  --box-shadow: 0 6px 16px rgb(30 27 75 / 18%);
  --padding-start: 14px;
  --padding-end: 14px;
  font-weight: 700;
}

.course-options {
  display: grid;
  gap: 14px;
  padding: 16px;
  border-top: 1px solid rgb(255 255 255 / 24%);
  background: rgb(30 27 75 / 14%);
}

.option-group h2 {
  margin: 0 0 8px;
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 700;
}

.option-buttons {
  display: grid;
  gap: 8px;
}

.level-buttons {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.grade-buttons {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.parallel-buttons {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.choice-button {
  min-height: 36px;
  margin: 0;
  --border-radius: 10px;
  --background: #ffffff;
  --background-hover: #eef2ff;
  --color: #4338ca;
  --box-shadow: none;
  font-size: 0.82rem;
  font-weight: 600;
}

.choice-button.is-selected {
  --background: #c7d2fe;
  --background-hover: #a5b4fc;
  --color: #312e81;
  --box-shadow: inset 0 0 0 2px #ffffff;
}

.selection-summary {
  margin: 0;
  padding-top: 4px;
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 600;
}

.save-course-button {
  width: 100%;
  margin: 0;
  --border-radius: 10px;
  --background: #ffffff;
  --background-hover: #eef2ff;
  --color: #4338ca;
  font-weight: 700;
}

.save-course-button:disabled {
  --background: #e2e8f0;
  --color: #64748b;
}

.added-courses {
  display: grid;
  gap: 10px;
  width: 100%;
  max-width: 480px;
  margin: 22px auto 0;
}

.added-courses-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2px;
}

.added-courses-heading h2 {
  margin: 0;
  color: #1e293b;
  font-size: 1.05rem;
  font-weight: 700;
}

.course-count {
  display: grid;
  min-width: 28px;
  height: 28px;
  place-items: center;
  padding: 0 7px;
  border-radius: 999px;
  background: #eef2ff;
  color: #4338ca;
  font-size: 0.8rem;
  font-weight: 700;
}

.added-course-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgb(15 23 42 / 5%);
}

.added-course-icon {
  display: grid;
  width: 34px;
  height: 34px;
  flex: 0 0 34px;
  place-items: center;
  border-radius: 10px;
  background: #d1fae5;
  color: #047857;
  font-weight: 700;
}

.added-course-card h3 {
  margin: 0 0 3px;
  color: #1e293b;
  font-size: 0.9rem;
  font-weight: 700;
}

.added-course-card p {
  margin: 0;
  color: #64748b;
  font-size: 0.82rem;
}

@media (max-width: 600px) {
  .add-course-header {
    flex-wrap: wrap;
    padding: 14px;
  }

  .add-course-button {
    align-self: flex-start;
  }

  .course-options {
    padding: 14px;
  }
}
</style>
