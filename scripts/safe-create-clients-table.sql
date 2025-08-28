-- Script seguro para crear/actualizar la tabla clients
-- Este script no causará errores si la tabla ya existe

-- 1. Crear tabla clients solo si no existe
CREATE TABLE IF NOT EXISTS clients (
    id SERIAL PRIMARY KEY,                       -- Client ID
    name VARCHAR(255) NOT NULL,                   -- Client Name
    phone VARCHAR(20) NOT NULL,                   -- Client Phone
    company VARCHAR(255),                         -- Client Company
    email VARCHAR(255),                           -- Client Email
    project_title VARCHAR(255),                   -- Project Title
    description TEXT,                             -- Project Description
    project_type VARCHAR(50),                     -- Project Type (web, mobile, desktop, etc.)
    budget DECIMAL(15,2),                         -- Project Budget
    sales_status VARCHAR(50) DEFAULT 'prospect', -- Sales Status (prospect, in process, closed)
    estado_venta VARCHAR(50) DEFAULT 'prospecto', -- Estado de venta (prospecto, en proceso, cerrado)
    status VARCHAR(50) DEFAULT 'nuevo',          -- Status (nuevo, activo, inactivo)
    assigned_by VARCHAR(100),                     -- User who assigned the client
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Creation Date
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP  -- Update Date
);

-- 2. Agregar columnas que puedan faltar (sin error si ya existen)
DO $$
BEGIN
    -- Agregar sales_status si no existe
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'clients' AND column_name = 'sales_status'
    ) THEN
        ALTER TABLE clients ADD COLUMN sales_status VARCHAR(50) DEFAULT 'prospect';
        RAISE NOTICE 'Columna sales_status agregada';
    END IF;
    
    -- Agregar estado_venta si no existe
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'clients' AND column_name = 'estado_venta'
    ) THEN
        ALTER TABLE clients ADD COLUMN estado_venta VARCHAR(50) DEFAULT 'prospecto';
        RAISE NOTICE 'Columna estado_venta agregada';
    END IF;
    
    -- Agregar status si no existe
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'clients' AND column_name = 'status'
    ) THEN
        ALTER TABLE clients ADD COLUMN status VARCHAR(50) DEFAULT 'nuevo';
        RAISE NOTICE 'Columna status agregada';
    END IF;
    
    -- Agregar assigned_by si no existe
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'clients' AND column_name = 'assigned_by'
    ) THEN
        ALTER TABLE clients ADD COLUMN assigned_by VARCHAR(100);
        RAISE NOTICE 'Columna assigned_by agregada';
    END IF;
END $$;

-- 3. Crear índices (IF NOT EXISTS evita errores si ya existen)
CREATE INDEX IF NOT EXISTS idx_clients_email ON clients(email);
CREATE INDEX IF NOT EXISTS idx_clients_phone ON clients(phone);
CREATE INDEX IF NOT EXISTS idx_clients_sales_status ON clients(sales_status);
CREATE INDEX IF NOT EXISTS idx_clients_estado_venta ON clients(estado_venta);
CREATE INDEX IF NOT EXISTS idx_clients_status ON clients(status);

-- 4. Crear función para actualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 5. Crear trigger (solo si no existe)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_clients_updated_at') THEN
        CREATE TRIGGER update_clients_updated_at
            BEFORE UPDATE ON clients
            FOR EACH ROW
            EXECUTE FUNCTION update_updated_at();
        RAISE NOTICE 'Trigger update_clients_updated_at creado';
    ELSE
        RAISE NOTICE 'Trigger update_clients_updated_at ya existe';
    END IF;
END $$;

-- 6. Verificar la estructura final
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_name = 'clients' 
ORDER BY ordinal_position;

-- 7. Mostrar resumen
DO $$
DECLARE
    client_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO client_count FROM clients;
    RAISE NOTICE '✅ Tabla clients configurada exitosamente!';
    RAISE NOTICE '📊 Total de clientes en la tabla: %', client_count;
    RAISE NOTICE '✅ Todos los campos necesarios están disponibles';
    RAISE NOTICE '✅ Índices y triggers configurados';
END $$;
