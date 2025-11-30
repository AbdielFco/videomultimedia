import React, { useState } from "react";

// Presentación simple en React (single-file). Usa TailwindCSS para estilos.
// Exporta por defecto un componente que puedes colocar en src/App.jsx

export default function PresentationApp() {
  const [copied, setCopied] = useState("");

  const copy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch (e) {
      console.error("No se pudo copiar", e);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6 md:p-12">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between p-6 bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold">
              Publica tu app de React en GitHub Pages
            </h1>
            <p className="text-sm opacity-90 mt-1">
              Comunica tu proyecto al mundo — guía práctica para estudiantes
            </p>
          </div>
          <nav className="space-x-3">
            <a href="#intro" className="text-sm hover:underline">
              Intro
            </a>
            <a href="#mision" className="text-sm hover:underline">
              Misión
            </a>
            <a href="#github" className="text-sm hover:underline">
              ¿Qué es?
            </a>
            <a href="#por-que" className="text-sm hover:underline">
              Por qué
            </a>
            <a href="#pasos" className="text-sm hover:underline">
              Pasos
            </a>
          </nav>
        </header>

        {/* Body */}
        <main className="p-6 md:p-10 space-y-8">
          {/* INTRODUCCIÓN */}
          <section id="intro" className="space-y-3">
            <h2 className="text-xl font-bold">
              Introducción — Comunicación y multimedia
            </h2>
            <p className="leading-relaxed">
              En la materia <strong>Herramienta Multimedia</strong> estudiamos
              cómo las herramientas digitales permiten comunicar ideas y atraer
              personas. No basta con crear una app: hay que <em>mostrarla</em>{" "}
              —hacerla accesible— para que cumpla su función comunicativa.
            </p>
          </section>

          {/* MISION */}
          <section id="mision" className="space-y-3">
            <h2 className="text-xl font-bold">Misión del tema</h2>
            <p className="leading-relaxed">
              <strong>Objetivo:</strong> Informar y guiar a estudiantes y
              desarrolladores sobre cómo publicar una app de React en GitHub
              Pages. Meta: que al finalizar entiendas qué es GitHub Pages, por
              qué usarlo y cómo hacerlo paso a paso.
            </p>
          </section>

          {/* QUE ES GITHUB PAGES */}
          <section id="github" className="space-y-3">
            <h2 className="text-xl font-bold">¿Qué es GitHub Pages?</h2>
            <p className="leading-relaxed">
              GitHub Pages es un servicio gratuito de GitHub que convierte el
              contenido de un repositorio en un sitio web estático accesible
              públicamente. Ideal para demos, portafolios y proyectos
              universitarios.
            </p>
          </section>

          {/* POR QUE USAR */}
          <section id="por-que" className="space-y-3">
            <h2 className="text-xl font-bold">¿Por qué usar GitHub Pages?</h2>
            <ul className="list-disc list-inside leading-relaxed">
              <li>Es gratuito y no requiere servidor.</li>
              <li>
                Rápido de configurar para proyectos estáticos o apps construidas
                con herramientas como Vite/CRA.
              </li>
              <li>
                Permite mostrar tu trabajo como parte de la comunicación
                multimedia: el proyecto ya no es local, es público.
              </li>
            </ul>
          </section>

          {/* PASOS */}
          <section id="pasos" className="space-y-4">
            <h2 className="text-xl font-bold">
              Pasos para publicar (resumen práctico)
            </h2>

            <article className="bg-slate-50 p-4 rounded-lg border">
              <h3 className="font-semibold">1. Instalar dependencia</h3>
              <p className="leading-relaxed">
                Instala el paquete que hará el deploy por ti:
              </p>
              <pre className="mt-3 p-3 rounded bg-white border text-sm overflow-auto">
                npm install gh-pages --save-dev
              </pre>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() =>
                    copy("npm install gh-pages --save-dev", "Instalar")
                  }
                  className="px-3 py-1 text-sm rounded bg-indigo-600 text-white hover:opacity-90"
                >
                  Copiar comando
                </button>
                {copied === "Instalar" && (
                  <span className="text-sm text-green-700">Copiado ✓</span>
                )}
              </div>
            </article>

            <article className="bg-slate-50 p-4 rounded-lg border">
              <h3 className="font-semibold">
                2. Configurar <code>package.json</code>
              </h3>
              <p className="leading-relaxed">
                Agrega la propiedad <code>homepage</code> y los scripts de
                despliegue:
              </p>
              <pre className="mt-3 p-3 rounded bg-white border text-sm overflow-auto">{`"homepage": "https://tu-usuario.github.io/tu-repo",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
`}</pre>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() =>
                    copy(
                      '"homepage": "https://tu-usuario.github.io/tu-repo"',
                      "Homepage"
                    )
                  }
                  className="px-3 py-1 text-sm rounded bg-indigo-600 text-white hover:opacity-90"
                >
                  Copiar ejemplo
                </button>
                {copied === "Homepage" && (
                  <span className="text-sm text-green-700">Copiado ✓</span>
                )}
              </div>
              <p className="mt-3 text-sm text-slate-600">
                Nota: si usas Create React App la carpeta de build es{" "}
                <code>build</code>; con Vite es <code>dist</code>.
              </p>
            </article>

            <article className="bg-slate-50 p-4 rounded-lg border">
              <h3 className="font-semibold">3. Subir a GitHub</h3>
              <ol className="list-decimal list-inside leading-relaxed">
                <li>Crear repositorio en GitHub.</li>
                <li>Hacer commit y push de tu proyecto.</li>
              </ol>
              <pre className="mt-3 p-3 rounded bg-white border text-sm overflow-auto">
                git init git add . git commit -m "Initial commit" git remote add
                origin https://github.com/tu-usuario/tu-repo.git git push -u
                origin main
              </pre>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() =>
                    copy(
                      'git init\ngit add .\ngit commit -m "Initial commit"\ngit remote add origin https://github.com/tu-usuario/tu-repo.git\ngit push -u origin main',
                      "Git"
                    )
                  }
                  className="px-3 py-1 text-sm rounded bg-indigo-600 text-white hover:opacity-90"
                >
                  Copiar comandos
                </button>
                {copied === "Git" && (
                  <span className="text-sm text-green-700">Copiado ✓</span>
                )}
              </div>
            </article>

            <article className="bg-slate-50 p-4 rounded-lg border">
              <h3 className="font-semibold">4. Ejecutar deploy</h3>
              <p className="leading-relaxed">
                Finalmente, ejecuta el script de despliegue:
              </p>
              <pre className="mt-3 p-3 rounded bg-white border text-sm overflow-auto">
                npm run deploy
              </pre>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => copy("npm run deploy", "Deploy")}
                  className="px-3 py-1 text-sm rounded bg-indigo-600 text-white hover:opacity-90"
                >
                  Copiar deploy
                </button>
                {copied === "Deploy" && (
                  <span className="text-sm text-green-700">Copiado ✓</span>
                )}
              </div>
              <p className="mt-3 text-sm text-slate-600">
                Después de ejecutar verás tu sitio en la URL configurada en{" "}
                <code>homepage</code>.
              </p>
            </article>
          </section>

          {/* CIERRE */}
          <section id="cierre" className="space-y-3">
            <h2 className="text-xl font-bold">Cierre — reflexión</h2>
            <p className="leading-relaxed">
              Publicar tu app es parte del proceso de comunicación: permite que
              tu trabajo llegue a otras personas, reciba feedback y forme parte
              de tu portafolio. GitHub Pages es una primera opción sencilla y
              gratuita para lograrlo.
            </p>
          </section>
        </main>

        <footer className="p-4 text-center text-xs text-slate-500">
          Hecho para la materia Herramienta Multimedia • Ejemplo educativo
        </footer>
      </div>
    </div>
  );
}
