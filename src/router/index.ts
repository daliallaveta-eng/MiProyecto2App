import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('../views/HomePage.vue'),
  },
  {
    path: '/usuarios',
    alias: '/Usuarios',
    name: 'Usuarios',
    component: () => import('../views/registros/Usuarios.vue'),
  },
  {
    path: '/estudiantes',
    alias: '/Estudiantes',
    name: 'Estudiantes',
    component: () => import('../views/registros/Estudiantes.vue'),
  },
  {
    path: '/docentes',
    alias: '/Docentes',
    name: 'Docentes',
    component: () => import('../views/registros/Docentes.vue'),
  },
  {
    path: '/libros',
    alias: '/Libros',
    name: 'Libros',
    component: () => import('../views/registros/Libros.vue'),
  },
  {
    path: '/cursos',
    alias: '/Cursos',
    name: 'Cursos',
    component: () => import('../views/registros/Cursos.vue'),
  },
  {
    path: '/calendario',
    alias: '/Calendario',
    name: 'Calendario',
    component: () => import('../views/registros/calendario.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/home',
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
