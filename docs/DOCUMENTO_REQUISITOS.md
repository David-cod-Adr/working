# Documento de Requisitos - FieldBook

## 1. Visión del Proyecto

FieldBook es una plataforma moderna de reserva de campos de fútbol que permite a los usuarios descubrir, reservar y gestionar sus partidos de forma fácil y transparente. El sistema incluye funcionalidades para jugadores, administradores de campos y un panel administrativo para gestionar operaciones.

## 2. Objetivos Principales

- **Jugadores**: Acceso fácil para descubrir campos, consultar disponibilidad, hacer reservas y gestionar sus bookings
- **Administradores**: Panel completo para gestionar campos, tarifas, reservas y visualizar estadísticas
- **Plataforma**: Sistema seguro, escalable y con excelente experiencia de usuario

## 3. Requisitos Funcionales

### 3.1 Autenticación y Gestión de Usuarios
- **RF-001**: Los usuarios pueden registrarse con email y contraseña
- **RF-002**: Los usuarios pueden iniciar sesión con Google OAuth
- **RF-003**: Confirmación de email para nuevas cuentas
- **RF-004**: Recuperación de contraseña por email
- **RF-005**: Los administradores tienen acceso a un panel restringido
- **RF-006**: Gestión de perfiles de usuario

### 3.2 Funcionalidades de Campos
- **RF-007**: Mostrar listado de campos disponibles en landing page
- **RF-008**: Ver detalles completos de un campo (nombre, ubicación, amenidades, tipo de superficie)
- **RF-009**: Los administradores pueden crear nuevos campos
- **RF-010**: Los administradores pueden editar información de campos
- **RF-011**: Los administradores pueden desactivar/activar campos

### 3.3 Sistema de Disponibilidad y Horarios
- **RF-012**: Mostrar horarios disponibles para cada día
- **RF-013**: Bloquear slots ocupados
- **RF-014**: Administradores pueden configurar horarios operativos
- **RF-015**: Soporte para horarios especiales (fines de semana, festivos)

### 3.4 Sistema de Tarifas y Cargos
- **RF-016**: Tarifas por hora base
- **RF-017**: Cargos por horas pico
- **RF-018**: Descuentos para reservas frecuentes
- **RF-019**: Cálculo dinámico de precio según duración y horario
- **RF-020**: Los administradores pueden crear y editar tarifas

### 3.5 Reservas y Bookings
- **RF-021**: Los usuarios pueden seleccionar fecha y hora
- **RF-022**: Los usuarios ingresan datos básicos (nombre, email, teléfono) al reservar
- **RF-023**: Cálculo automático del precio total
- **RF-024**: Confirmación de reserva
- **RF-025**: Los usuarios pueden ver sus reservas en el dashboard
- **RF-026**: Los usuarios pueden cancelar reservas
- **RF-027**: Historial de reservas con notas

### 3.6 Panel de Usuario
- **RF-028**: Dashboard con resumen de reservas
- **RF-029**: Estadísticas: total de reservas, gastos
- **RF-030**: Listado de reservas próximas
- **RF-031**: Listado de reservas pasadas
- **RF-032**: Perfil de usuario editable

### 3.7 Panel Administrativo
- **RF-033**: Dashboard con métricas clave (total reservas, ingresos, campos activos)
- **RF-034**: Gráficos de ingresos y reservas
- **RF-035**: Gestión de reservas (ver, aprobar, rechazar, cancelar)
- **RF-036**: Gestión de campos (CRUD)
- **RF-037**: Gestión de tarifas (CRUD)
- **RF-038**: Filtrado de reservas por estado, fechas, campo
- **RF-039**: Exportación de reportes

## 4. Requisitos No Funcionales

### 4.1 Seguridad
- **RNF-001**: Autenticación con JWT tokens
- **RNF-002**: Row Level Security (RLS) en base de datos
- **RNF-003**: Validación de entrada en lado servidor
- **RNF-004**: Contraseñas hasheadas con bcrypt
- **RNF-005**: Protección contra CSRF

### 4.2 Rendimiento
- **RNF-006**: Tiempo de carga de landing page < 2 segundos
- **RNF-007**: Caché de campos disponibles
- **RNF-008**: Optimización de imágenes
- **RNF-009**: CDN para contenido estático

### 4.3 Escalabilidad
- **RNF-010**: Arquitectura preparada para crecer
- **RNF-011**: Base de datos optimizada con índices
- **RNF-012**: Posibilidad de agregar más integraciones

### 4.4 Usabilidad
- **RNF-013**: Interfaz responsive (mobile, tablet, desktop)
- **RNF-014**: Accesibilidad WCAG 2.1 AA
- **RNF-015**: Tiempos de respuesta < 1 segundo
- **RNF-016**: Confirmaciones visuales de acciones

### 4.5 Disponibilidad
- **RNF-017**: Uptime del 99.5%
- **RNF-018**: Backups automáticos diarios
- **RNF-019**: Plan de recuperación ante desastres

## 5. Casos de Uso

### CU-001: Registrarse
**Actor**: Usuario no autenticado  
**Flujo**: Email → Password → Confirmación → Login

### CU-002: Buscar campo
**Actor**: Usuario no autenticado  
**Flujo**: Home → Ver campos → Seleccionar campo → Ver detalles

### CU-003: Hacer reserva
**Actor**: Usuario autenticado  
**Flujo**: Seleccionar campo → Fecha/Hora → Ingreso de datos → Confirmación

### CU-004: Ver reservas
**Actor**: Usuario autenticado  
**Flujo**: Dashboard → Ver reservas → Seleccionar → Ver detalles

### CU-005: Gestionar campos (Admin)
**Actor**: Administrador  
**Flujo**: Admin Panel → Campos → CRUD → Guardar

### CU-006: Ver estadísticas (Admin)
**Actor**: Administrador  
**Flujo**: Admin Panel → Dashboard → Ver gráficos → Análisis

## 6. Restricciones

- Mínimo 30 minutos por reserva
- Máximo 4 horas por reserva
- Cancellación hasta 24 horas antes
- Solo administradores pueden crear campos
- Campos activos no pueden ser eliminados

## 7. Supuestos

- Los usuarios tienen acceso a internet confiable
- Los administradores son empleados verificados
- La moneda será en dólares o moneda local según configuración
- Email de confirmación llega en máximo 5 minutos
