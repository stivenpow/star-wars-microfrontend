# Star Wars Microfrontend

Este proyecto es un micro frontend desarrollado en React que consume datos de la REST-API de Star Wars (SWAPI). La aplicación permite visualizar personajes y planetas del universo de Star Wars, ofreciendo una experiencia interactiva y amigable.

## Estructura del Proyecto

El proyecto está organizado de la siguiente manera:

- **src/**: Contiene el código fuente de la aplicación.
  - **components/**: Componentes reutilizables de la aplicación.
    - **PeopleList/**: Componente que muestra una lista de personajes.
    - **PeopleDetail/**: Componente que muestra los detalles de un personaje específico.
    - **PlanetsList/**: Componente que muestra una lista de planetas y sus residentes.
    - **Pagination/**: Componente que maneja la paginación de resultados.
    - **Header/**: Componente que muestra el encabezado de la aplicación.
  - **pages/**: Páginas principales de la aplicación.
    - **PeoplePage.tsx**: Página que muestra la lista de personajes.
    - **PeopleDetailPage.tsx**: Página que muestra los detalles de un personaje.
    - **PlanetsPage.tsx**: Página que muestra la lista de planetas.
  - **services/**: Funciones para realizar llamadas a la API de SWAPI.
  - **hooks/**: Hook personalizado para manejar solicitudes a la API.
  - **types/**: Definiciones de tipos e interfaces utilizadas en la aplicación.
  - **App.tsx**: Punto de entrada de la aplicación.
  - **index.tsx**: Renderiza el componente `App` en el DOM.

## Instalación

Para instalar y ejecutar el proyecto, sigue estos pasos:

1. Clona el repositorio:
   ```
   git clone <URL_DEL_REPOSITORIO>
   cd star-wars-microfrontend
   ```

2. Instala las dependencias:
   ```
   npm install
   ```

3. Inicia la aplicación:
   ```
   npm run dev
   ```

La aplicación estará disponible en `http://localhost:3000`.

## Uso

- Navega a la página de personajes para ver una lista de personajes de Star Wars.
- Haz clic en un personaje para ver más detalles sobre él.
- Navega a la página de planetas para ver una lista de planetas y sus residentes.

## Contribuciones

Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o un pull request.

## Licencia

Este proyecto está bajo la Licencia MIT.