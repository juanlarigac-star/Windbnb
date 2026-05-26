<img width="1858" height="817" alt="image" src="https://github.com/user-attachments/assets/5c41fc35-3481-412e-9b12-a17180458823" /># Windbnb
Como usar GitHub Projects para organizar tus proyectos de programación 
##  Equipo de Desarrollo y Roles

El proyecto se gestiona de forma colaborativa mediante un tablero ágil en GitHub. A continuación, se detallan los integrantes del equipo encargados del desarrollo, revisión y administración del repositorio:

| Colaborador | Usuario de GitHub | Rol en el Proyecto | Permisos |
| :--- | :--- | :--- | :--- |
| **Juan** | [@juanlarigac-star](https://github.com/juanlarigac-star) | Administrador / Project Manager | `Admin` |
| **Elder Vega** | [@eldervegaortiz](https://github.com/eldervegaortiz) | Desarrollador (Backend/Frontend) | `Write` (Escritura) |
| **Esteban** | [@esteban141312-ship-it](https://github.com/esteban141312-ship-it) | Desarrollador (Backend/Frontend) | `Write` (Escritura) |
| **Rey Sebastian** | [@reysebastian09diaz-netizen](https://github.com/reysebastian09diaz-netizen) | Desarrollador (Backend/Frontend) | `Write` (Escritura) |

### 🛠️ Gestión de Permisos

* **Admin:** Control total sobre la configuración del repositorio, gestión de ramas protegidas y asignación de accesos al equipo.
* **Write (Escritura):** Capacidad activa para crear ramas (`branches`), subir cambios (`push`), abrir y cerrar `issues`, y gestionar Pull Requests dentro del tablero Kanban.

* ## 📊 Estado del Proyecto y Flujo de Trabajo (Kanban)

El desarrollo del proyecto se gestiona utilizando metodologías ágiles a través de un tablero Kanban en GitHub Projects. El estado actual de las tareas se distribuye de la siguiente manera:

###  Resumen del Tablero

* **Backlog (Por empezar):** Contiene los requisitos pendientes y la maquetación detallada de la interfaz (ej: creación de cajones de filtros, refinamiento de requisitos, tarjetas de propiedad).
* **Ready (Listo para tomar):** Tareas priorizadas listas para que un desarrollador las asigne, incluyendo el Setup inicial y la API REST de productos.
* **In Progress (En desarrollo):** Tareas que se están codificando actualmente (Configuración de Boilerplate, maquetación de la navegación y la documentación técnica de la API).
* **In Review (En revisión/QA):** Código terminado que está pasando por pruebas unitarias o revisión por pares (Code Review), como la interfaz del catálogo y la lógica de autenticación.
* **Done (Completado):** Tareas finalizadas con éxito (Diseño de Mockups UI/UX de alta fidelidad y automatización del Pipeline de CI/CD).

---

###  Flujo de Trabajo del Equipo

Para mantener el repositorio limpio y organizado, seguimos este ciclo de vida para cada característica (`Feature`):

1. **Planificación:** Toda nueva necesidad se registra como un *Issue* en la columna **Backlog**.
2. **Asignación:** Cuando un desarrollador está libre, mueve un Issue a **Ready** y luego a **In Progress**, asignándose la tarea a sí mismo.
3. **Desarrollo:** Se crea una rama (`branch`) local con un nombre descriptivo relacionado al Issue.
4. **Revisión:** Al terminar el código, se abre un *Pull Request* hacia la rama de desarrollo principal, moviendo el Issue a **In Review** para que otro compañero verifique los cambios.
5. **Cierre:** Una vez aprobado el código y superadas las pruebas integradas, se realiza el *Merge* y la tarea pasa automáticamente a **Done**.
