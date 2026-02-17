🇺🇸 [English](README.md) | 🇪🇸 **Español**

# EA PlantUML (ArchiMate) VSC Extension

Toolkit de Arquitectura Empresarial para **PlantUML + ArchiMate** dentro de Visual Studio Code.

Diseñado para arquitectos que buscan velocidad, consistencia y gobernanza al modelar con ArchiMate.

---

## 🚀 ¿Qué es EA PlantUML?

EA PlantUML (ArchiMate) mejora la experiencia de modelado ArchiMate en VS Code proporcionando:

- Soporte completo para todos los macros de **Archimate-PlantUML** (elementos + relaciones)
- Snippets inteligentes (abreviaturas cortas + nombres completos)
- Documentación hover (**Español e Inglés**)
- Autocompletado opcional
- Estructura preparada para uso profesional en Arquitectura Empresarial

Inspirado en la librería oficial Archimate-PlantUML:  
https://github.com/plantuml-stdlib/Archimate-PlantUML

---

## 🎯 ¿Qué problema resuelve?

Modelar ArchiMate con PlantUML “crudo” puede ser:

- Lento (hay que memorizar firmas de macros)
- Propenso a errores
- Difícil de estandarizar en equipos

EA PlantUML aporta:

- Descubrimiento (documentación contextual)
- Consistencia (snippets estandarizados)
- Alineación con buenas prácticas de gobernanza
- Ciclos de modelado más rápidos

Convierte PlantUML en un verdadero entorno de modelado de Arquitectura Empresarial.

---

## 🛠 Requisitos

Esta extensión funciona junto con la extensión oficial de PlantUML para VS Code:

https://marketplace.visualstudio.com/items?itemName=jebbs.plantuml

### Requisitos para renderizado local

Debés instalar:

- **Java** → Necesario para ejecutar PlantUML
- **Graphviz** → Necesario para calcular el layout del diagrama

Si utilizás renderizado por servidor, seguir la documentación oficial de la extensión PlantUML.

---

## 📦 Instalación

1. Abrir VS Code
2. Ir a Extensiones
3. Buscar: **EA PlantUML (ArchiMate)**
4. Click en Instalar

---

## ▶ Cómo empezar

Crear un archivo `.puml` nuevo:

```plantuml
@startuml
!include <archimate/Archimate>
```

Agregar tu primer elemento:

```plantuml
Business_Process(BP_Checkout, Checkout)
```

Pasar el mouse sobre el macro para ver documentación y firma.

---

## 🔤 Abreviaturas de Snippets

| Snippet | Expande a |
|---|---|
| `bp` | `Business_Process` |
| `ba` | `Business_Actor` |
| `br` | `Business_Role` |
| `bs` | `Business_Service` |
| `ac` | `Application_Component` |
| `as` | `Application_Service` |
| `do` | `Data_Object` |
| `tn` | `Technology_Node` |
| `ts` | `Technology_Service` |
| `ss` | `System_Software` |
| `grp` | `Grouping(...) { ... }` |
| `rtrg` | `Rel_Triggering` |
| `racc` | `Rel_Access` |
| `rcomp` | `Rel_Composition` |
| `ragg` | `Rel_Aggregation` |
| `rassoc` | `Rel_Association` |

Los nombres completos de todos los macros también están disponibles mediante autocompletado.

---

## 💡 ¿Por qué EA PlantUML?

| Sin EA PlantUML | Con EA PlantUML |
|-----------------|-----------------|
| Memorizar macros | Documentación contextual |
| Estructura manual | Snippets inteligentes |
| Sin guía de uso | Uso estructurado |
| Modelado más lento | Iteración más rápida |

Pensado para casos reales de Arquitectura Empresarial.

---

## 🏬 Casos de uso típicos

- Mapas de Capacidades
- Paisajes de Aplicaciones
- Vistas de Arquitectura de Plataforma
- Alineación Negocio → Aplicación
- Modelado de integraciones
- Iniciativas basadas en TOGAF

---

## 📸 Capturas de pantalla

### Snippet Autocomplete

![Snippet Autocomplete](docs/screenshots/alias-snippet.png)

### Documentación Hover

![Hover Documentation](docs/screenshots/hover.png)

---

## 🔗 Documentación Técnica

Ver: `docs/DEVELOPMENT.md`

---

## 👩‍💻 Mantenido por

**Maru Amallo**  
Arquitecta Empresarial  
https://maruamallo.com

🇦🇷 Creado en Argentina para la Arquitectura Empresarial global

---

## 📄 Licencia

MIT
