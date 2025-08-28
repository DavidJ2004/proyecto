-- Script para actualizar la tabla clients existente
-- Este script modifica la tabla sin eliminarla

-- 1. Verificar si la columna sales_status existe, si no, agregarla
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'clients' AND column_name = 'sales_status'
    ) THEN
        ALTER TABLE clients ADD COLUMN sales_status VARCHAR(50) DEFAULT 'prospect';
        RAISE NOTICE 'Columna sales_status agregada';
    ELSE
        RAISE NOTICE 'Columna sales_status ya existe';
    END IF;
END $$;

-- 2. Verificar si la columna estado_venta existe, si no, agregarla
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'clients' AND column_name = 'estado_venta'
    ) THEN
        ALTER TABLE clients ADD COLUMN estado_venta VARCHAR(50) DEFAULT 'prospecto';
        RAISE NOTICE 'Columna estado_venta agregada';
    ELSE
        RAISE NOTICE 'Columna estado_venta ya existe';
    END IF;
END $$;

-- 3. Verificar si la columna status existe, si no, agregarla
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'clients' AND column_name = 'status'
    ) THEN
        ALTER TABLE clients ADD COLUMN status VARCHAR(50) DEFAULT 'nuevo';
        RAISE NOTICE 'Columna status agregada';
    ELSE
        RAISE NOTICE 'Columna status ya existe';
    END IF;
END $$;

-- 4. Verificar si la columna assigned_by existe, si no, agregarla
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'clients' AND column_name = 'assigned_by'
    ) THEN
        ALTER TABLE clients ADD COLUMN assigned_by VARCHAR(100);
        RAISE NOTICE 'Columna assigned_by agregada';
    ELSE
        RAISE NOTICE 'Columna assigned_by ya existe';
    END IF;
END $$;

-- 5. Crear índices si no existen
CREATE INDEX IF NOT EXISTS idx_clients_email ON clients(email);
CREATE INDEX IF NOT EXISTS idx_clients_phone ON clients(phone);
CREATE INDEX IF NOT EXISTS idx_clients_sales_status ON clients(sales_status);
CREATE INDEX IF NOT EXISTS idx_clients_estado_venta ON clients(estado_venta);
CREATE INDEX IF NOT EXISTS idx_clients_status ON clients(status);

-- 6. Crear función para actualizar updated_at si no existe
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 7. Crear trigger para actualizar updated_at si no existe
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

-- 8. Verificar la estructura final de la tabla
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_name = 'clients' 
ORDER BY ordinal_position;

-- 9. Mostrar mensaje de éxito
DO $$
BEGIN
    RAISE NOTICE '✅ Tabla clients actualizada exitosamente!';
    RAISE NOTICE '✅ Todos los campos necesarios están disponibles';
    RAISE NOTICE '✅ Índices y triggers configurados';
END $$;
