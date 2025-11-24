# Manual Técnico - FieldBook

## Tabla de Contenidos
1. [Arquitectura del Sistema](#arquitectura-del-sistema)
2. [Stack Tecnológico](#stack-tecnológico)
3. [Estructura de Base de Datos](#estructura-de-base-de-datos)
4. [Autenticación y Seguridad](#autenticación-y-seguridad)
5. [API y Endpoints](#api-y-endpoints)
6. [Componentes Principales](#componentes-principales)
7. [Guía de Instalación](#guía-de-instalación)
8. [Deployment](#deployment)

## Arquitectura del Sistema

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                      Cliente (Next.js)                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Landing Page │  │ Auth Pages   │  │  Dashboards  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            ↓
                   Next.js API Routes
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              Supabase Backend                                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         PostgreSQL Database                          │  │
│  │  ├─ users (auth)                                    │  │
│  │  ├─ profiles                                        │  │
│  │  ├─ fields                                          │  │
│  │  ├─ availability_slots                              │  │
│  │  ├─ reservations                                    │  │
│  │  └─ charges                                         │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Row Level Security (RLS)                     │  │
│  │  ├─ Usuarios ven solo sus datos                     │  │
│  │  ├─ Administradores ven todo                        │  │
│  │  └─ Datos públicos accesibles                       │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
\`\`\`

## Stack Tecnológico

### Frontend
\`\`\`
Next.js 16 (App Router)
├── React 19.2
├── TypeScript
├── Tailwind CSS v4
├── shadcn/ui components
├── Recharts (gráficos)
└── SWR (data fetching)
\`\`\`

### Backend
\`\`\`
Next.js API Routes
├── Server Actions
├── Route Handlers
└── Middleware
\`\`\`

### Base de Datos
\`\`\`
Supabase (PostgreSQL)
├── Authentication
├── Row Level Security (RLS)
├── Real-time subscriptions
└── REST API
\`\`\`

### Autenticación
\`\`\`
Supabase Auth
├── Email/Password
├── Google OAuth
├── JWT tokens
├── Session management
└── Email confirmation
\`\`\`

## Estructura de Base de Datos

### Tabla: users (Supabase Auth)
\`\`\`sql
-- Administrada por Supabase
id (UUID) -- PK
email (VARCHAR)
encrypted_password (VARCHAR)
email_confirmed_at (TIMESTAMP)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
\`\`\`

### Tabla: profiles
\`\`\`sql
id (UUID) -- PK, FK(users.id)
user_id (UUID)
user_type (ENUM) -- 'user', 'admin'
full_name (VARCHAR)
phone (VARCHAR)
avatar_url (TEXT)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)

-- Índices
CREATE INDEX idx_profiles_user_type ON profiles(user_type);
\`\`\`

### Tabla: fields
\`\`\`sql
id (UUID) -- PK
name (VARCHAR)
description (TEXT)
location (VARCHAR)
latitude (DECIMAL)
longitude (DECIMAL)
surface_type (VARCHAR) -- 'grass', 'artificial', 'concrete'
capacity (INTEGER)
amenities (TEXT[]) -- 'parking', 'lights', 'changing_rooms'
is_active (BOOLEAN)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)

-- Índices
CREATE INDEX idx_fields_is_active ON fields(is_active);
\`\`\`

### Tabla: availability_slots
\`\`\`sql
id (UUID) -- PK
field_id (UUID) -- FK(fields.id)
day_of_week (INTEGER) -- 0-6 (Monday-Sunday)
start_time (TIME)
end_time (TIME)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)

-- Índices
CREATE INDEX idx_slots_field_id ON availability_slots(field_id);
\`\`\`

### Tabla: reservations
\`\`\`sql
id (UUID) -- PK
field_id (UUID) -- FK(fields.id)
user_id (UUID) -- FK(users.id)
reservation_date (DATE)
start_time (TIME)
end_time (TIME)
customer_full_name (VARCHAR)
customer_email (VARCHAR)
customer_phone (VARCHAR)
total_price (DECIMAL)
status (ENUM) -- 'confirmed', 'completed', 'cancelled'
notes (TEXT)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)

-- Índices
CREATE INDEX idx_reservations_user_id ON reservations(user_id);
CREATE INDEX idx_reservations_field_id ON reservations(field_id);
CREATE INDEX idx_reservations_date ON reservations(reservation_date);
\`\`\`

### Tabla: charges
\`\`\`sql
id (UUID) -- PK
field_id (UUID) -- FK(fields.id)
charge_type (ENUM) -- 'hourly', 'peak_hours', 'discount'
amount (DECIMAL)
description (VARCHAR)
start_time (TIME) -- Para peak_hours
end_time (TIME) -- Para peak_hours
is_active (BOOLEAN)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)

-- Índices
CREATE INDEX idx_charges_field_id ON charges(field_id);
CREATE INDEX idx_charges_type ON charges(charge_type);
\`\`\`

## Autenticación y Seguridad

### Flujo de Autenticación

\`\`\`
1. Usuario se registra
   └─> Email/Password o Google OAuth
   └─> Supabase crea usuario
   └─> Email de confirmación enviado
   
2. Usuario confirma email
   └─> Cuenta activada
   └─> Perfil creado en tabla profiles
   
3. Usuario inicia sesión
   └─> Supabase genera JWT
   └─> JWT almacenado en cookies
   
4. Requests posteriores
   └─> Middleware valida JWT
   └─> Request autorizado
   └─> Datos filtrados por RLS
\`\`\`

### Row Level Security (RLS)

\`\`\`sql
-- Usuarios ven solo sus propios datos
CREATE POLICY "Users can view own profile" ON profiles
FOR SELECT USING (auth.uid() = id);

-- Usuarios ven sus propias reservas
CREATE POLICY "Users can view own reservations" ON reservations
FOR SELECT USING (auth.uid() = user_id);

-- Solo administradores ven todo
CREATE POLICY "Admins view all reservations" ON reservations
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.user_type = 'admin'
  )
);

-- Solo administradores pueden crear campos
CREATE POLICY "Only admins can create fields" ON fields
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.user_type = 'admin'
  )
);
\`\`\`

### Validación y Seguridad

\`\`\`typescript
// Validación en servidor
const validateReservation = (data: ReservationInput) => {
  if (!data.customer_full_name?.trim()) {
    throw new Error("Full name required");
  }
  if (!isValidEmail(data.customer_email)) {
    throw new Error("Invalid email");
  }
  if (!isValidPhone(data.customer_phone)) {
    throw new Error("Invalid phone");
  }
  // Validar horarios, precios, etc.
}

// Encriptación de datos sensibles
// Supabase maneja bcrypt para contraseñas
// TLS/SSL para transmisión
\`\`\`

## API y Endpoints

### Autenticación
\`\`\`
POST /auth/sign-up
  Body: { email, password }
  Response: { user, session }

POST /auth/sign-in
  Body: { email, password }
  Response: { user, session }

POST /auth/sign-out
  Response: { success }

POST /auth/callback
  Query: { code }
  Response: redirect
\`\`\`

### Campos
\`\`\`
GET /api/fields
  Response: Field[]

GET /api/fields/:id
  Response: Field

POST /api/fields (admin)
  Body: FieldInput
  Response: Field

PUT /api/fields/:id (admin)
  Body: FieldInput
  Response: Field

DELETE /api/fields/:id (admin)
  Response: { success }
\`\`\`

### Reservas
\`\`\`
GET /api/reservations
  Response: Reservation[]

GET /api/reservations/:id
  Response: Reservation

POST /api/reservations
  Body: ReservationInput
  Response: Reservation

PUT /api/reservations/:id
  Body: ReservationInput
  Response: Reservation

DELETE /api/reservations/:id
  Response: { success }
\`\`\`

### Disponibilidad
\`\`\`
GET /api/availability/:fieldId
  Query: { date }
  Response: TimeSlot[]

POST /api/availability (admin)
  Body: AvailabilityInput
  Response: TimeSlot
\`\`\`

### Tarifas
\`\`\`
GET /api/charges/:fieldId
  Response: Charge[]

POST /api/charges (admin)
  Body: ChargeInput
  Response: Charge

PUT /api/charges/:id (admin)
  Body: ChargeInput
  Response: Charge
\`\`\`

## Componentes Principales

### Frontend Components

\`\`\`
app/
├── (auth)/
│   ├── login/
│   ├── sign-up/
│   └── callback/
├── dashboard/
│   └── page.tsx (usuario)
├── field/
│   └── [id]/page.tsx
├── admin/
│   ├── page.tsx (dashboard)
│   ├── fields/
│   ├── reservations/
│   └── charges/
└── page.tsx (landing)

components/
├── navbar.tsx
├── field-card.tsx
├── auth-form.tsx
├── reservation-form.tsx
├── time-slot-picker.tsx
├── admin-navbar.tsx
├── admin-guard.tsx
└── ui/
\`\`\`

### Utilidades

\`\`\`
lib/supabase/
├── client.ts -- Cliente browser
├── server.ts -- Cliente servidor
└── middleware.ts -- Validaciones

utils/
├── auth.ts -- Funciones auth
├── pricing.ts -- Cálculo de precios
└── validation.ts -- Validadores
\`\`\`

## Guía de Instalación

### Requisitos Previos
\`\`\`
Node.js 18+
npm o yarn
Cuenta Supabase
\`\`\`

### Pasos de Instalación

1. **Clonar repositorio**
\`\`\`bash
git clone <repository>
cd fieldbook
npm install
\`\`\`

2. **Configurar variables de entorno**
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NEXT_PUBLIC_SUPABASE_REDIRECT_URL=http://localhost:3000
\`\`\`

3. **Crear base de datos**
\`\`\`bash
# Ejecutar scripts SQL
psql -h <host> -U <user> -d <database> -f scripts/001_create_tables.sql
psql -h <host> -U <user> -d <database> -f scripts/002_insert_sample_data.sql
psql -h <host> -U <user> -d <database> -f scripts/003_add_customer_data_to_reservations.sql
\`\`\`

4. **Iniciar desarrollo**
\`\`\`bash
npm run dev
# http://localhost:3000
\`\`\`

## Deployment

### Vercel (Recomendado)

1. Push a GitHub
\`\`\`bash
git push origin main
\`\`\`

2. Importar en Vercel
- Ir a https://vercel.com
- Click "Import Project"
- Seleccionar repo
- Configurar variables de entorno
- Deploy

3. Variables de entorno en Vercel
\`\`\`
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL
SUPABASE_URL
\`\`\`

### Docker

\`\`\`dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

\`\`\`bash
docker build -t fieldbook .
docker run -p 3000:3000 -e NEXT_PUBLIC_SUPABASE_URL=... fieldbook
\`\`\`

### Checklist Pre-Deployment

- [ ] Todas las variables de entorno configuradas
- [ ] RLS habilitado en base de datos
- [ ] Backups automáticos configurados
- [ ] Email SMTP configurado
- [ ] Dominio custom configurado
- [ ] SSL certificado instalado
- [ ] Monitoring activado
- [ ] Logs centralizados
- [ ] Plan de recuperación documentado

## Mantenimiento

### Backups
\`\`\`
Supabase maneja backups automáticos diarios
Retención: 7 días para backups automáticos
Backups manuales: Disponibles en dashboard
\`\`\`

### Monitoreo
\`\`\`
- Logs en Vercel Analytics
- Performance insights en Next.js
- Database metrics en Supabase
- Alertas para errores críticos
\`\`\`

### Actualizaciones
\`\`\`
npm update           # Actualizar dependencias
npm audit fix        # Corregir vulnerabilidades
npm run lint         # Verificar código
npm run build        # Build de producción
\`\`\`

## Troubleshooting

### Error: "Missing Supabase environment variables"
**Solución**: Verificar que `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` estén configuradas en Vercel/ambiente local.

### Error: "Cannot coerce the result"
**Solución**: El usuario no existe o RLS rechaza el acceso. Verificar que el usuario esté creado en profiles.

### Error: "PGRST116"
**Solución**: Consulta retornó 0 filas. Verificar que los datos existan en la base de datos.

### Performance lenta
**Solución**: 
- Añadir índices en columnas frecuentemente consultadas
- Usar caché de Supabase
- Optimizar queries
- Implementar pagination

## Recursos

- [Documentación Next.js](https://nextjs.org/docs)
- [Documentación Supabase](https://supabase.com/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
