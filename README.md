# Microservicios - Angel Ruiz

Este proyecto implementa una arquitectura de microservicios con un frontend en Angular, un backend en Spring Boot y una base de datos MySQL, todo orquestado con Docker Compose.

## 🏗️ Arquitectura del Sistema

El proyecto está compuesto por tres servicios principales que se comunican entre sí:

```
┌─────────────────┐    HTTP     ┌─────────────────┐    JDBC     ┌─────────────────┐
│   Frontend      │ ──────────► │    Backend      │ ──────────► │   MySQL DB      │
│   (Angular)     │             │  (Spring Boot)  │             │                 │
│   Puerto: 3000  │             │   Puerto: 8000  │             │   Puerto: 3306  │
└─────────────────┘             └─────────────────┘             └─────────────────┘
```

## 📋 Servicios Incluidos

### 1. **Base de Datos MySQL** (`db-mysql-angel`)
- **Imagen**: `mysql:8.0`
- **Puerto**: `3306`
- **Base de datos**: `angelruiz_db`
- **Usuario**: `angel_ruiz`
- **Contraseña**: `angel_arreola`
- **Volumen persistente**: `db_data_mysql`
- **Health Check**: Verificación automática de conectividad

### 2. **Backend API** (`ruiz-backend`)
- **Tecnología**: Spring Boot 3.5.6 con Java 17
- **Puerto**: `8000`
- **Context Path**: `/api`
- **Funcionalidades**:
  - CRUD completo para gestión de libros
  - Endpoint de nombre personalizado
  - CORS habilitado para comunicación con frontend
- **Dependencias**: MySQL (espera a que esté saludable)

### 3. **Frontend Angular** (`angel-frontend`)
- **Tecnología**: Angular 20.3.0
- **Puerto**: `3000`
- **Funcionalidades**:
  - Interfaz de usuario para gestión de libros
  - Comunicación con API backend
  - Servicios HTTP para operaciones CRUD
- **Dependencias**: Backend (espera a que esté listo)

## 🔧 Cómo Levantar el Entorno

### Prerrequisitos
- Docker instalado
- Docker Compose instalado

### Pasos para ejecutar

1. **Clonar el repositorio** (si no lo has hecho):
   ```bash
   git clone <url-del-repositorio>
   cd microservicios-angel_ruiz
   ```

2. **Levantar todos los servicios**:
   ```bash
   docker-compose up --build
   ```

3. **Verificar que los servicios estén funcionando**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000/api
   - Base de datos: localhost:3306

### Comandos útiles

```bash
# Levantar en segundo plano
docker-compose up -d --build

# Ver logs de todos los servicios
docker-compose logs

# Ver logs de un servicio específico
docker-compose logs ruiz-backend

# Detener todos los servicios
docker-compose down

# Detener y eliminar volúmenes (¡CUIDADO! Borra la BD)
docker-compose down -v

# Reconstruir un servicio específico
docker-compose up --build ruiz-backend
```

## 🌐 Comunicación Entre Servicios

### Red Interna
Todos los servicios están conectados a la red `red-angel` que permite la comunicación interna por nombre de servicio.

### Flujo de Comunicación

1. **Usuario → Frontend**: El usuario interactúa con la interfaz Angular
2. **Frontend → Backend**: Angular hace peticiones HTTP a `http://ruiz-backend:8000/api`
3. **Backend → Base de Datos**: Spring Boot se conecta a `db-mysql-angel:3306`

### Endpoints Disponibles

#### Backend API (http://localhost:8000/api)

- `GET /ruiz` - Obtiene el nombre completo
- `GET /libros` - Lista todos los libros
- `POST /libros` - Crea un nuevo libro
- `GET /libros/{id}` - Obtiene un libro por ID
- `PUT /libros/{id}` - Actualiza un libro
- `DELETE /libros/{id}` - Elimina un libro

#### Ejemplo de petición:
```bash
curl -X GET http://localhost:8000/api/libros
```

## 📁 Estructura del Proyecto

```
microservicios-angel_ruiz/
├── docker-compose.yml          # Orquestación de servicios
├── backend-api/                # Backend Spring Boot
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/angelruiz/backend_api/
│       │   ├── controller/     # Controladores REST
│       │   ├── model/          # Entidades JPA
│       │   ├── repository/     # Repositorios de datos
│       │   └── service/        # Lógica de negocio
│       └── resources/
│           └── application.properties
├── frontend-Angel_Ruiz/        # Frontend Angular
│   ├── Dockerfile
│   ├── package.json
│   └── src/app/
│       ├── services/           # Servicios HTTP
│       └── libros/             # Componentes de libros
└── README.md                   # Este archivo
```

## 🔍 Monitoreo y Debugging

### Verificar estado de los servicios
```bash
docker-compose ps
```

### Conectarse a la base de datos
```bash
docker exec -it db-mysql-angel mysql -u angel_ruiz -p angelruiz_db
```

### Ver logs en tiempo real
```bash
docker-compose logs -f
```

## 🚀 Desarrollo

### Para desarrollo local sin Docker:

1. **Backend**:
   ```bash
   cd backend-api
   ./mvnw spring-boot:run
   ```

2. **Frontend**:
   ```bash
   cd frontend-Angel_Ruiz
   npm install
   npm start
   ```

3. **Base de datos**: Usar MySQL local o Docker solo para la BD

## 📝 Notas Importantes

- El backend espera a que la base de datos esté saludable antes de iniciar
- El frontend espera a que el backend esté listo antes de iniciar
- Los datos de la base de datos persisten en el volumen `db_data_mysql`
- CORS está configurado para permitir comunicación desde `http://localhost:3000`

## 🐛 Solución de Problemas

### Si el backend no puede conectarse a la BD:
- Verificar que MySQL esté saludable: `docker-compose logs db-mysql-angel`
- Verificar las variables de entorno en `docker-compose.yml`

### Si el frontend no puede conectar al backend:
- Verificar que el backend esté ejecutándose: `docker-compose logs ruiz-backend`
- Verificar la URL en `frontend-Angel_Ruiz/src/app/services/api.ts`

### Si hay problemas de puertos:
- Verificar que los puertos 3000, 8000 y 3306 estén libres
- Cambiar los puertos en `docker-compose.yml` si es necesario
