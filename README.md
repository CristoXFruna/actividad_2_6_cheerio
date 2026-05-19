
# Actividad 2.6: Evaluación de exploración de JavaScript en backend + Cheerio

## Objetivo
Este proyecto implementa un web scraper básico desarrollado en Node.js y Express utilizando Cheerio. Su finalidad es consumir el HTML de una fuente externa (Hacker News), procesar sus elementos mediante selectores específicos para extraer campos clave y exponer los datos estructurados en formato JSON a través de un endpoint API, cumpliendo con una arquitectura limpia dividida en capas (Routes, Controllers y Services).

## Instalación
Para instalar los módulos y dependencias requeridas del archivo package.json, ejecute:
```bash
npm install

```

## Ejecución

Para levantar el servidor localmente, ejecute el siguiente comando en su terminal:

```bash
node src/app.js

```

## Endpoints y Ejemplo de Request/Response

* **Endpoint expuesto:** `GET /api/scrape`
* **URL de prueba local:** `http://localhost:3000/api/scrape`

### Ejemplo de respuesta exitosa (Response JSON):

```json
{
  "status": "success",
  "count": 10,
  "data": [
    {
      "rank": 1,
      "title": "Example Post Title",
      "link": "[https://example.com/article](https://example.com/article)",
      "id": "428910"
    }
  ]
}

```

## Explicación de Selectores y Datos Extraídos

Se seleccionó la plataforma **Hacker News** (`https://news.ycombinator.com/`) debido a su estructura semántica limpia basada en contenedores de clase `.athing`. Utilizando **Cheerio**, se cargó dicho árbol de nodos y se extrajeron 3 campos por cada elemento:

1. **Título (`title`):** Se localizó usando el selector `.titleline > a` obteniendo su valor textual limpio con `.text().trim()`.
2. **Enlace (`link`):** Se mapeó utilizando el mismo selector anterior `.titleline > a`, recuperando el atributo `.attr('href')`.
3. **ID (`id`):** Se obtuvo leyendo directamente el atributo identificador `.attr('id')` presente de forma nativa en la etiqueta contenedora `.athing`.

