# NexAquA Dashboard v2.0 — Angular 17

Plataforma completa de monitoreo de agua con landing page, autenticación y dashboard interactivo.

---

## Instalación rápida

```bash
# 1. Instalar dependencias
cd nexaqua-dashboard
npm install

# 2. Servidor de desarrollo
ng serve

# 3. Abrir en http://localhost:4200
```

**Credenciales de prueba** (mock):
- Email: cualquier email válido
- Contraseña: mínimo 6 caracteres

---

## Estructura del proyecto

```
src/app/
├── landing/                    ← Página informativa pública
│   ├── landing.component.ts
│   ├── landing.component.html
│   └── landing.component.scss
│
├── auth/
│   ├── auth.service.ts         ← ⭐ Conectar Firebase aquí
│   ├── auth.guard.ts           ← Protege rutas del dashboard
│   └── login/
│       ├── login.component.ts
│       ├── login.component.html
│       └── login.component.scss
│
└── dashboard/
    ├── dashboard.component.*   ← Shell: sidebar + topbar
    ├── home/                   ← Métricas, gráficas, opiniones
    ├── sistema/                ← Nodos, sensores, umbrales
    ├── estadisticas/           ← Stats para inversionistas
    ├── alertas/                ← Historial + filtros + resolver
    └── ajustes/                ← Perfil, invernadero, notifs
```

---

## Flujo de navegación

```
/ (landing)  →  /login  →  /dashboard/home
                              ├── /dashboard/sistema
                              ├── /dashboard/estadisticas
                              ├── /dashboard/alertas
                              └── /dashboard/ajustes
```

---

## Conectar Firebase Auth

### 1. Instalar Firebase

```bash
npm install firebase @angular/fire
```

### 2. Crear proyecto en Firebase Console
- Ir a https://console.firebase.google.com
- Crear proyecto → Agregar app Web → Copiar config

### 3. Reemplazar el método `login()` en `auth.service.ts`

```typescript
// Importaciones a agregar
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, onAuthStateChanged } from 'firebase/auth';

// Tu config de Firebase (reemplazar con la tuya)
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROJECT.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROJECT.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Reemplazar el método login() simulado con:
async login(email: string, password: string): Promise<void> {
  const result = await signInWithEmailAndPassword(auth, email, password);
  const user: User = {
    uid:         result.user.uid,
    email:       result.user.email || '',
    displayName: result.user.displayName || email.split('@')[0],
    invernadero: 'Mi Invernadero',
    photoURL:    result.user.photoURL || undefined,
  };
  this.currentUser.set(user);
  this.isLoggedIn.set(true);
  this.router.navigate(['/dashboard']);
}

// Reemplazar logout() con:
async logout(): Promise<void> {
  await auth.signOut();
  this.currentUser.set(null);
  this.isLoggedIn.set(false);
  this.router.navigate(['/']);
}
```

### 4. Conectar el botón de Google en `login.component.ts`

```typescript
async loginWithGoogle() {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  // Mismo mapeo de usuario que arriba
}
```

---

## Secciones del dashboard

| Sección | Funcionalidades |
|---|---|
| **Inicio** | KPIs en vivo, gráfica histórica con tabs, control de válvulas, alertas recientes, calificaciones |
| **Sistema** | Estado de nodos, sensores conectados, batería, señal, configuración de umbrales deslizables |
| **Estadísticas** | KPIs de impacto, gráficas de crecimiento, retención, segmentos, mercado TAM/SAM/SOM, hitos |
| **Alertas** | Historial completo, filtros por gravedad, marcar como resuelta, estado en tiempo real |
| **Ajustes** | Perfil de usuario, datos del invernadero, notificaciones por canal, preferencias de alerta |

---

## Dependencias

| Paquete | Versión | Uso |
|---|---|---|
| @angular/core | ^17.3 | Framework |
| @angular/router | ^17.3 | Navegación y rutas |
| @angular/forms | ^17.3 | Formularios reactivos |
| chart.js | ^4.4.1 | Gráficas interactivas |
| firebase (opcional) | ^10.x | Autenticación real |
