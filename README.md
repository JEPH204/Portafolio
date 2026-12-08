# JP//PERDOMO · Portafolio

Mi portafolio personal como desarrollador Full-Stack junior.

🔗 **Mi Porfatolio:** [jeph204.github.io/Portafolio](https://jeph204.github.io/Portafolio/)
🎨 **Diseño en Figma (el inicial):** [Idea Portafolio](https://www.figma.com/design/3Ff9gWkVK0cusCcXrRTHms/Idea-Portafolio?node-id=0-1&t=6Td54qPgvd42lRnE-1)

## La idea

Quería un portafolio que no se viera como una plantilla más tuve que reorganizar mis ideas. 
Me gustan los videojuegos y la estética de Cyberpunk 2077 me pareció perfecta para esto: 
los proyectos son "contratos", mis habilidades son el "cyberware" que tengo instalado (por la tematica del cyberpunk)
y el formulario de contacto es un "canal abierto" el cual aun esta pendiente de funcionalidad.

Detrás del estilo, la idea es simple: que quien entre vea rápido qué he construido,
qué problema resuelve cada proyecto y cómo contactarme.

## Qué vas a encontrar

- **Inicio:** quién soy y qué hago.
- **Contratos:** mis proyectos en un carrusel, contados por el problema que resuelven.
- **Expediente:** un poco sobre mí y mi experiencia.
- **Cyberware:** las tecnologías y métodos con los que trabajo.
- **Canal:** un formulario para escribirme.

También tiene modo claro y oscuro, y se adapta a celular.

## Cómo está hecho

HTML, CSS y JavaScript, sin frameworks ni plantillas. Lo hice así a propósito, para
entender bien cada parte en vez de depender de una librería.

Los proyectos y las habilidades viven en `js/portfolio-data.js`, separados del diseño.
Si quiero agregar un proyecto nuevo, solo copio un bloque y cambio los datos.

```
├── index.html
├── css/        → colores, estilos base, componentes y secciones
├── js/         → datos, carrusel, menú, tema y formulario
└── assets/     → imágenes y CV
```

## Pendientes

- [ ] Conectar el formulario de contacto
- [ ] Agregar capturas de los proyectos
- [ ] Enlazar el repositorio de cada proyecto
