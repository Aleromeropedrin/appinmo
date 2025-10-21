Entrega Final Curso Desarrollo de Applicaciones //
Instituto Coderhouse //
Comision 83870 //
Profesor Pablo Macia //
Entregado por Alejandro Romero Pedrin //

# PROYECTO APPINMO 

**Gestión inmobiliaria profesional**: Aplicación móvil para agentes inmobiliarios con funciones de alta, listado y agendamiento de visitas. Diseñada para trabajar **online y offline**, sincronizando datos automáticamente al recuperar conexión.

## Características principales

- 🔐 **Autenticación segura** con Firebase Authentication
- 🏠 **Registro de propiedades**: venta, alquiler, por categorías (apartamento, casa, oficina, terreno, monoambiente)
- 📍 **Georeferenciación simulada**: asignación automática de zona (Norte, Centro, Sur) y coordenadas GPS
- 🗓️ **Agendamiento de visitas** con validación de horario (9:00 a 17:00)
- 💾 **Persistencia offline** con AsyncStorage (guarda propiedades y visitas sin conexión)
- 🔄 **Sincronización automática** con Firebase Realtime Database al recuperar red
- 🌐 **Navegación intuitiva** con menú de iconos y acceso rápido
- 👥 **Perfil institucional**: sección "Nosotros" con misión y visión

## Tecnologías utilizadas

- **React Native** (Expo)
- **Expo Router** (navegación basada en archivos)
- **Firebase**
  - Authentication (autenticación de usuarios)
  - Realtime Database (almacenamiento y sincronización)
- **AsyncStorage** (persistencia local)
- **TypeScript** (tipado seguro)

## Instalación

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/Aleromeropedrin/appinmo.git
   cd appinmo
