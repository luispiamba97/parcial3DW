# parcial3DW

# Sitio Web Institucional - Fundación Herman Rivas Urrea

## Integrantes: Luis Fernando Piamba - Jose Julian Velasquez
## Electiva -  Desarrollo de aplicaciones web

Sitio web institucional desarrollado a medida para la **Fundación Herman Rivas Urrea**, diseñado para presentar su oferta académica, marco legal, noticias, galería institucional y canales de contacto e inscripción virtual.

---

## 🚀 Tecnologías Utilizadas

El proyecto fue construido desde cero priorizando el rendimiento, la velocidad de carga y un diseño adaptable (*responsive*), sin depender de gestores de contenido pesados:

* **HTML5:** Estructuración semántica de las vistas principales (`index.html`, `oferta.html`, `marcolegal.html`, entre otras).
* **Tailwind CSS:** Framework de utilidades utilizado para el diseño moderno, sistema de grillas, espaciados y adaptabilidad en dispositivos móviles y escritorio.
* **CSS3:** Estilos personalizados complementarios, animaciones y ajustes visuales específicos de la identidad gráfica de la fundación.
* **JavaScript (Vanilla JS):** Lógica interactiva del lado del cliente, control de eventos, modales dinámicos y manipulación del DOM.
* **EmailJS:** Integración directa en el *frontend* para el envío de formularios de contacto y preinscripción hacia correo electrónico de prueba (gmail) sin necesidad de configurar un servidor *backend* dedicado.

---

## ✨ Características Principales

* **Página de Inicio Dinámica:** Encabezado institucional, *banner* principal deslizante (*slider*), sección de noticias y galería fotográfica de estudiantes y docentes.
* **Catálogo de Oferta Académica (`oferta.html`):** Presentación estructurada de los programas y cursos disponibles.
* **Visor de Marco Legal Protegido (`marcolegal.html`):** Implementación de ventanas modales para la lectura de documentos PDF institucionales en línea, con restricciones de descarga directa para proteger la documentación.
* **Ventana Emergente (*Pop-up*) de Preinscripción:** Modal promocional con gestión de eventos de apertura y cierre para campañas de inscripción virtual gratuita.
* **Formulario de Contacto Funcional:** Validación de campos (nombre, correo, teléfono y mensaje) conectada mediante la API de **EmailJS**.

---

## 📂 Estructura del Proyecto

```text
├── index.html          # Página principal (Inicio, noticias, galería, pop-up)
├── oferta.html         # Catálogo de oferta académica
├── marcolegal.html     # Documentación institucional con visor PDF modal
├── css/                # Hojas de estilo personalizadas
├── js/                 # Scripts de interactividad, modales y configuración EmailJS
└── img/                # Imágenes y logotipos
└── documentos/         # Documentos PDF