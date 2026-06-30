# La Tienda — Frontend (React + Vite)

Frontend que se conecta a tu API **LaTiendaAPI** (.NET 8). Incluye:

- **Login** (`/login`)
- **Registro** (`/registro`)
- **Productos** (`/productos`) — vista protegida, solo visible si iniciaste sesión. CRUD completo (crear, listar, editar, eliminar).

## 1. Instalar dependencias

```bash
cd latienda-front
npm install
```

## 2. Configurar el puerto de tu API

El proxy ya está apuntando al puerto que vi en tu `launchSettings.json`:

```js
// vite.config.js
target: 'https://localhost:50627'
```

Si tu API corre en otro puerto, cámbialo ahí.

## 3. Habilitar CORS en tu API (si no lo tienes)

Aunque usamos un proxy de Vite (que evita problemas de CORS en desarrollo), te recomiendo igual agregar CORS a tu `Program.cs` por si despliegas el front en otro dominio luego:

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// ... después de builder.Build():
app.UseCors("AllowFrontend");
```

## 4. Correr ambos proyectos

**Terminal 1 — API (.NET):**
```bash
dotnet run
```

**Terminal 2 — Frontend:**
```bash
cd latienda-front
npm run dev
```

Abre `http://localhost:5173`.

## Estructura

```
src/
  context/AuthContext.jsx   → maneja token JWT y nombre de usuario (localStorage)
  services/api.js           → todas las llamadas a la API (login, registro, productos)
  components/
    ProtectedRoute.jsx      → bloquea /productos si no hay token
    ProductModal.jsx        → formulario crear/editar producto
    DeleteModal.jsx         → confirmación de borrado
  pages/
    Login.jsx
    Register.jsx
    Productos.jsx           → dashboard con tabla + CRUD
```

## Endpoints que consume

| Acción | Método | Endpoint |
|---|---|---|
| Login | POST | `/api/Auth/login` |
| Registro | POST | `/api/Auth/Registrar` |
| Listar productos | GET | `/api/Producto/Lista` |
| Crear producto | POST | `/api/Producto/Guardar` |
| Editar producto | PUT | `/api/Producto/Editar/{id}` |
| Eliminar producto | DELETE | `/api/Producto/Eliminar/{id}` |

El token JWT se guarda en `localStorage` y se manda en cada petición protegida como `Authorization: Bearer {token}`.
