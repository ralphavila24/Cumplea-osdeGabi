# Proyecto Fullstack: Interpolación

Este proyecto combina el frontend (React con Vite) y el backend (Node.js + Express) en una sola aplicación lista para desplegar en **Render** o correr localmente.

---

## 🚀 Cómo ejecutar localmente

1. **Instala las dependencias del frontend y compílalo:**

```bash
cd frontend
npm install
npm run build
```

2. **Copia el build al backend:**

```bash
cp -r dist/* ../server/public
```

3. **Instala las dependencias del backend y ejecuta:**

```bash
cd ../server
npm install
node index.js
```

La app estará corriendo en: [http://localhost:3000](http://localhost:3000)

---

## ☁️ Despliegue en Render

1. **Sube este proyecto como un nuevo repositorio en GitHub.**
2. **Entra a [https://render.com](https://render.com) y crea un nuevo servicio Web.**
3. **Configura lo siguiente:**
   - **Root Directory:** `server`
   - **Start command:** `node index.js`
   - **Build command:** 
     ```bash
     cd ../frontend && npm install && npm run build && cp -r dist/* ../server/public
     ```
4. **Render instalará y correrá tu app desde una sola URL.**

---

## 📁 Estructura del proyecto

```
interpolacion-fullstack/
├── frontend/        # App React (Vite)
├── server/          # Backend Node.js + Express
│   ├── public/      # Aquí se alojan los archivos del frontend ya compilados
```

---

¡Y listo! 🚀