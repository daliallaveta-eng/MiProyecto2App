<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar class="students-toolbar">
        <ion-title>Estudiantes</ion-title>
        <ion-buttons slot="start">
          <ion-button router-link="/home" class="home-button" aria-label="Volver al inicio">
            <ion-icon :icon="homeOutline" slot="start" />
            Inicio
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <section class="students-dashboard">
        <ion-card class="count-card">
          <ion-card-content class="count-content">
            <div>
              <h2>Estudiantes registrados</h2>
              <p>Total en el sistema</p>
            </div>
            <span class="student-count">{{ estudiantes.length }}</span>
          </ion-card-content>
        </ion-card>

        <div class="records-heading">
          <h2>Registro de estudiantes</h2>
          <ion-button class="add-button" @click="modalAbierto = true">
            <ion-icon :icon="personAddOutline" slot="start" />
            Agregar estudiante
          </ion-button>
        </div>

        <ion-list v-if="estudiantes.length" class="record-list">
          <ion-item v-for="estudiante in estudiantes" :key="estudiante.correo">
            <ion-label>
              <h2>{{ estudiante.nombre }} {{ estudiante.apellido }}</h2>
              <p>{{ estudiante.correo }}</p>
            </ion-label>
          </ion-item>
        </ion-list>
        <p v-else class="empty-state">Aún no hay estudiantes registrados.</p>
      </section>

      <ion-modal :is-open="modalAbierto" @did-dismiss="cerrarFormulario">
        <ion-header>
          <ion-toolbar class="modal-toolbar">
            <ion-title>Registro de estudiante</ion-title>
            <ion-buttons slot="end">
              <ion-button @click="cerrarFormulario">Cancelar</ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>
        <ion-content class="ion-padding">
          <form class="student-form" @submit.prevent="agregarEstudiante">
            <p class="form-intro">Completa la información para registrar un nuevo estudiante.</p>
            <div class="form-grid">
              <ion-item lines="none" class="student-field">
                <ion-input
                  v-model="nuevoEstudiante.nombre"
                  label="Nombre"
                  label-placement="stacked"
                  autocomplete="given-name"
                  required
                />
              </ion-item>
              <ion-item lines="none" class="student-field">
                <ion-input
                  v-model="nuevoEstudiante.apellido"
                  label="Apellido"
                  label-placement="stacked"
                  autocomplete="family-name"
                  required
                />
              </ion-item>
              <ion-item lines="none" class="student-field email-field">
                <ion-input
                  v-model="nuevoEstudiante.correo"
                  type="email"
                  label="Correo electrónico"
                  label-placement="stacked"
                  autocomplete="email"
                  required
                />
              </ion-item>
            </div>
            <ion-note v-if="errorFormulario" color="danger">{{ errorFormulario }}</ion-note>
            <ion-button expand="block" type="submit" class="save-button"> Guardar estudiante </ion-button>
          </form>
        </ion-content>
      </ion-modal>
    </ion-content>
  </ion-page>
</template>
<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent,
  IonModal,
  IonItem,
  IonInput,
  IonList,
  IonLabel,
  IonNote,
} from '@ionic/vue';
import { ref } from 'vue';
import { homeOutline, personAddOutline } from 'ionicons/icons';

defineOptions({ name: 'EstudiantesPage' });

interface Estudiante {
  nombre: string;
  apellido: string;
  correo: string;
}

function formularioVacio(): Estudiante {
  return {
    nombre: '',
    apellido: '',
    correo: '',
  };
}

const estudiantes = ref<Estudiante[]>([]);
const nuevoEstudiante = ref<Estudiante>(formularioVacio());
const modalAbierto = ref(false);
const errorFormulario = ref('');

function cerrarFormulario() {
  modalAbierto.value = false;
  nuevoEstudiante.value = formularioVacio();
  errorFormulario.value = '';
}

function agregarEstudiante() {
  const registro: Estudiante = {
    nombre: nuevoEstudiante.value.nombre.trim(),
    apellido: nuevoEstudiante.value.apellido.trim(),
    correo: nuevoEstudiante.value.correo.trim(),
  };

  if (!registro.nombre || !registro.apellido || !registro.correo) {
    errorFormulario.value = 'Completa todos los campos obligatorios.';
    return;
  }

  if (estudiantes.value.some((estudiante) => estudiante.correo.toLowerCase() === registro.correo.toLowerCase())) {
    errorFormulario.value = 'Ya existe un estudiante con ese correo electrónico.';
    return;
  }

  estudiantes.value.unshift(registro);
  cerrarFormulario();
}
</script>

<style scoped>
.students-toolbar {
  --background: #4338ca;
  --color: #ffffff;
}

.students-toolbar ion-title {
  font-weight: 700;
}

.students-dashboard {
  max-width: 900px;
  margin: 0 auto;
}

.count-card {
  max-width: 300px;
  margin: 8px 0 24px;
  border-radius: 14px;
  --background: linear-gradient(125deg, #4338ca, #7c3aed);
  --color: #ffffff;
  box-shadow: 0 10px 24px rgb(67 56 202 / 20%);
}

.count-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
}

.count-content h2,
.records-heading h2 {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}

.count-content h2 {
  color: #ffffff;
}

.count-content p {
  margin: 4px 0 0;
  color: rgb(255 255 255 / 78%);
}

.student-count {
  display: grid;
  width: 52px;
  height: 52px;
  place-items: center;
  border-radius: 16px;
  background: rgb(255 255 255 / 18%);
  color: #ffffff;
  font-size: 2rem;
  font-weight: 700;
}

.records-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}

.records-heading h2 {
  color: #1e293b;
}

.record-list {
  overflow: hidden;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  background: #ffffff;
  box-shadow: 0 4px 16px rgb(15 23 42 / 5%);
}

.record-list ion-item {
  --background: #ffffff;
  --border-color: #e2e8f0;
}

.record-list ion-label h2 {
  color: #1e293b;
  font-weight: 600;
}

.record-list ion-label p {
  color: #64748b;
}

.empty-state {
  padding: 24px;
  border: 1px dashed #cbd5e1;
  border-radius: 14px;
  background: #f8fafc;
  color: #64748b;
  text-align: center;
}

.add-button {
  --border-radius: 12px;
  --background: #4f46e5;
  --background-hover: #4338ca;
  --box-shadow: 0 6px 14px rgb(79 70 229 / 20%);
  font-weight: 600;
}

.student-form {
  display: grid;
  gap: 18px;
  max-width: 580px;
  margin: 0 auto;
}

.form-intro {
  margin: 0;
  color: #64748b;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.student-field {
  --background: #f8fafc;
  --border-radius: 12px;
  --highlight-color-focused: #4f46e5;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.email-field {
  grid-column: 1 / -1;
}

.save-button {
  --border-radius: 12px;
  --background: #4f46e5;
  --background-hover: #4338ca;
}

ion-modal {
  --width: min(720px, calc(100% - 24px));
  --height: min(760px, calc(100% - 24px));
  --border-radius: 18px;
}

.modal-toolbar {
  --background: #f8fafc;
  --color: #1e293b;
}

.home-button {
  --border-radius: 12px;
  font-weight: 600;
}

@media (max-width: 600px) {
  .records-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
