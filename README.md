# Frontend Mentor - Interactive rating component solution

Esta es una solución al reto [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Los retos de Frontend Mentor ayudan a mejorar tus habilidades de desarrollo construyendo proyectos reales.

## Tabla de contenido

- [Resumen](#resumen)
  - [El reto](#el-reto)
  - [Captura de pantalla](#captura-de-pantalla)
  - [Enlaces](#enlaces)
- [Mi proceso](#mi-proceso)
  - [Construido con](#construido-con)
  - [Lo que aprendí](#lo-que-aprendí)
  - [Desarrollo futuro](#desarrollo-futuro)
  - [Recursos útiles](#recursos-útiles)
- [Autor](#autor)
- [Agradecimientos](#agradecimientos)

## Resumen

### El reto

Los usuarios deben poder:

- Ver el layout óptimo para la app según el tamaño de pantalla de su dispositivo.
- Ver los estados hover en todos los elementos interactivos.
- Seleccionar y enviar una calificación numérica.
- Ver la tarjeta de agradecimiento tras enviar la calificación.

### Captura de pantalla

![Vista previa del proyecto](./design/solution-rating.png)
![Vista previa del proyecto](./design/solution-thanks.png)

### Enlaces

- URL del repositorio: [GitHub](https://github.com/marco-moya/Interactive-rating-component)
- URL del sitio: [GitHub Pages](https://marco-moya.github.io/Interactive-rating-component)

## Mi proceso

### Construido con

- HTML5 semántico
- SCSS (CSS compilado)
- Flexbox
- Mobile-first workflow
- JavaScript Vanilla
- [Overpass](https://fonts.google.com/specimen/Overpass) - Google Fonts

### Lo que aprendí

- Personalización de radio buttons usando SCSS y selectores avanzados.
- Manejo de estados y transiciones entre pantallas con JavaScript puro.
- Aplicación de diseño responsivo y buenas prácticas de accesibilidad.

```js
$form.addEventListener("submit", (e) => {
  e.preventDefault();
  $selectedRating.textContent = selectedValue;
  $rating.classList.add("hidden");
  $thankyou.classList.remove("hidden");
});
```

### Desarrollo futuro

- Mejorar la accesibilidad para usuarios con teclado y lectores de pantalla.
- Añadir animaciones de transición entre pantallas.

### Recursos útiles

- [Guía de Markdown](https://www.markdownguide.org/)
- [Documentación de Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [Documentación de SCSS](https://sass-lang.com/guide)

## Autor

- Frontend Mentor - [@marco-moya](https://www.frontendmentor.io/profile/marco-moya)

## Agradecimientos

Gracias a Frontend Mentor por los retos y a la comunidad por la inspiración y feedback.
