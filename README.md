# Sistema de Control de Pedidos – REST API

## Descripción

Proyecto personal desarrollado para gestionar y controlar pedidos mediante una API REST.

El sistema permite administrar pedidos a través de operaciones CRUD, implementar autenticación y proteger el acceso a los recursos mediante JSON Web Tokens (JWT).

El objetivo del proyecto es desarrollar una solución backend que permita organizar la información y gestionar las operaciones principales de un sistema de pedidos.

## Funcionalidades

- **Autenticación JWT:** generación y validación de tokens para controlar el acceso.
- **API REST:** endpoints para gestionar los recursos del sistema.
- **CRUD de pedidos:** creación, consulta, actualización y eliminación de pedidos.
- **Rutas y controladores:** organización de la lógica de la aplicación.
- **Middleware:** procesamiento de solicitudes y control de acceso.
- **Gestión de datos:** administración de pedidos y sus identificadores.

## Tecnologías utilizadas

- JavaScript
- Node.js
- Express.js
- JWT (JSON Web Token)
- MySQL (integración prevista o implementada, según el estado del proyecto)
- Thunder Client
- Git y GitHub

## Estructura del proyecto

```text
proyecto-pedidos/
│
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   └── app.js
│
├── server.js
├── package.json
└── README.md
```

## Instalación y ejecución

1. Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

2. Instalar las dependencias:

```bash
npm install
```

3. Configurar las variables de entorno necesarias en un archivo `.env`.

4. Iniciar el servidor:

```bash
npm run dev
```

## Objetivo del proyecto

Aplicar conocimientos de desarrollo backend mediante la construcción de una API REST, incorporando autenticación, manejo de rutas, middleware y operaciones CRUD.

## Autor

Proyecto personal desarrollado como parte de mi formación en desarrollo de software y programación Backend.
