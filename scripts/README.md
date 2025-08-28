# Scripts SQL para Base de Datos de Clientes

Este directorio contiene scripts SQL para gestionar la base de datos de clientes del sistema Krakedev.

## 📁 Archivos Incluidos

### 1. `create-tables.sql`
**Propósito**: Crear las tablas principales de la base de datos
- Tabla `clients` (clientes)
- Tabla `follow_ups` (seguimientos)
- Tabla `meetings` (reuniones)
- Índices para optimizar consultas
- Triggers para actualización automática de timestamps

### 2. `insert-client-data.sql`
**Propósito**: Script avanzado con funciones para insertar clientes
- Función `insert_new_client()` para insertar clientes individuales
- Procedimiento `insert_multiple_clients()` para insertar múltiples clientes
- Ejemplos de uso con diferentes tipos de proyectos
- Consultas de verificación y estadísticas

### 3. `insert-simple-client-data.sql`
**Propósito**: Script simple para insertar datos directamente
- Inserciones directas con INSERT INTO
- 6 clientes de ejemplo con diferentes tipos de proyectos
- Consultas de verificación incluidas
- Ideal para pruebas rápidas

### 4. `update-form-fields.sql`
**Propósito**: Documentación para actualizar el formulario
- Estructura completa de la tabla clients
- Campos faltantes en el formulario actual
- Validaciones recomendadas
- Instrucciones para actualizar el frontend

## 🚀 Cómo Usar los Scripts

### Paso 1: Crear las Tablas
```sql
-- Ejecutar primero para crear la estructura de la base de datos
\i scripts/create-tables.sql
```

### Paso 2: Insertar Datos de Prueba
```sql
-- Opción A: Script simple (recomendado para empezar)
\i scripts/insert-simple-client-data.sql

-- Opción B: Script avanzado con funciones
\i scripts/insert-client-data.sql
```

### Paso 3: Verificar los Datos
```sql
-- Ver todos los clientes
SELECT * FROM clients ORDER BY created_at DESC;

-- Ver clientes con seguimientos
SELECT c.name, c.phone, c.company, f.tipo, f.descripcion 
FROM clients c 
LEFT JOIN follow_ups f ON c.id = f.client_id;
```

## 📋 Estructura del Formulario "Nuevo Cliente"

### Campos Actuales en el Formulario:
- ✅ **Nombre del Cliente** → `name`
- ✅ **Celular** → `phone` (obligatorio)
- ✅ **Empresa** → `company`
- ✅ **Título del Proyecto** → `project_title`
- ✅ **Correo** → `email`

### Campos Faltantes (Recomendados):
- ❌ **Descripción del Proyecto** → `description`
- ❌ **Tipo de Proyecto** → `project_type`
- ❌ **Presupuesto Estimado** → `budget`

### Campos Automáticos:
- 🔄 **Estado** → `status` (automático: 'nuevo')
- 🔄 **Estado de Venta** → `estado_venta` (automático: 'prospecto')
- 🔄 **Registrado por** → `assigned_by` (automático: 'Secretario')
- 🔄 **Fecha de Creación** → `created_at` (automático)
- 🔄 **Fecha de Actualización** → `updated_at` (automático)

## 🛠️ Ejemplos de Uso

### Insertar un Cliente Individual
```sql
-- Usando la función (script avanzado)
SELECT insert_new_client(
    'Juan Pérez',
    '3001234567',
    'Empresa ABC',
    'Sistema Web',
    'juan@empresa.com',
    'Desarrollo de sistema web completo',
    'web',
    15000000,
    'Secretario'
);

-- Insertar directamente
INSERT INTO clients (name, phone, company, project_title, email)
VALUES ('María García', '3109876543', 'Startup XYZ', 'App Móvil', 'maria@startup.com');
```

### Insertar Múltiples Clientes
```sql
-- Usando el procedimiento (script avanzado)
CALL insert_multiple_clients();

-- O ejecutar el script simple completo
\i scripts/insert-simple-client-data.sql
```

## 📊 Consultas Útiles

### Estadísticas de Clientes
```sql
-- Total de clientes por tipo de proyecto
SELECT 
    project_type,
    COUNT(*) as total,
    AVG(budget) as presupuesto_promedio
FROM clients 
WHERE project_type IS NOT NULL
GROUP BY project_type;

-- Clientes por estado de venta
SELECT 
    estado_venta,
    COUNT(*) as cantidad
FROM clients 
GROUP BY estado_venta
ORDER BY cantidad DESC;
```

### Seguimientos de Clientes
```sql
-- Ver seguimientos de un cliente específico
SELECT 
    c.name,
    f.tipo,
    f.descripcion,
    f.fecha_creacion
FROM clients c
JOIN follow_ups f ON c.id = f.client_id
WHERE c.phone = '3001234567'
ORDER BY f.fecha_creacion DESC;
```

## 🔧 Mantenimiento

### Limpiar Datos de Prueba
```sql
-- Eliminar todos los clientes de prueba
DELETE FROM follow_ups WHERE tipo = 'registro_cliente';
DELETE FROM clients WHERE assigned_by = 'Secretario';
```

### Verificar Integridad
```sql
-- Verificar que no hay clientes huérfanos
SELECT c.id, c.name 
FROM clients c 
LEFT JOIN follow_ups f ON c.id = f.client_id 
WHERE f.id IS NULL;
```

## 📝 Notas Importantes

1. **Orden de Ejecución**: Siempre ejecutar `create-tables.sql` primero
2. **Backup**: Hacer backup antes de ejecutar scripts de inserción masiva
3. **Validaciones**: Los scripts incluyen validaciones básicas
4. **Formulario**: Considerar actualizar el formulario HTML con los campos faltantes
5. **Permisos**: Asegurar que el usuario de la base de datos tenga permisos de escritura

## 🆘 Solución de Problemas

### Error: "relation does not exist"
- Ejecutar primero `create-tables.sql`

### Error: "duplicate key value"
- Los scripts usan `ON CONFLICT DO NOTHING` para evitar duplicados

### Error: "permission denied"
- Verificar permisos del usuario de la base de datos

### Datos no aparecen
- Verificar que las consultas incluyan `ORDER BY created_at DESC`
- Revisar que no haya filtros aplicados

## 📞 Soporte

Para dudas o problemas con los scripts, revisar:
1. Los comentarios en cada script
2. Las consultas de verificación incluidas
3. La documentación del esquema de Prisma
4. Los logs de la aplicación
