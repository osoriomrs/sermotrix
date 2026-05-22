CREATE DATABASE IF NOT EXISTS sermotrix CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sermotrix;

DROP TABLE IF EXISTS reparaciones;
DROP TABLE IF EXISTS piezas;
DROP TABLE IF EXISTS vehiculos;
DROP TABLE IF EXISTS clientes;

CREATE TABLE clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  telefono VARCHAR(20) NOT NULL,
  tipo ENUM('Particular', 'Empresa') NOT NULL DEFAULT 'Particular',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE vehiculos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_cliente INT NOT NULL,
  marca VARCHAR(50) NOT NULL,
  modelo VARCHAR(50) NOT NULL,
  matricula VARCHAR(12) NOT NULL UNIQUE,
  anio INT NOT NULL,
  estado ENUM('Recepcionado', 'Diagnosticando', 'En reparacion', 'Listo', 'Entregado') NOT NULL DEFAULT 'Recepcionado',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_vehiculos_clientes FOREIGN KEY (id_cliente) REFERENCES clientes(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT chk_vehiculos_anio CHECK (anio BETWEEN 1980 AND 2035)
);

CREATE TABLE piezas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL,
  referencia VARCHAR(40) NOT NULL UNIQUE,
  stock INT NOT NULL DEFAULT 0,
  precio DECIMAL(10,2) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT chk_piezas_stock CHECK (stock >= 0),
  CONSTRAINT chk_piezas_precio CHECK (precio >= 0)
);

CREATE TABLE reparaciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_vehiculo INT NOT NULL,
  id_pieza INT NULL,
  descripcion TEXT NOT NULL,
  horas DECIMAL(5,2) NOT NULL,
  estado ENUM('Pendiente', 'En curso', 'Finalizada') NOT NULL DEFAULT 'Pendiente',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_reparaciones_vehiculos FOREIGN KEY (id_vehiculo) REFERENCES vehiculos(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_reparaciones_piezas FOREIGN KEY (id_pieza) REFERENCES piezas(id)
    ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT chk_reparaciones_horas CHECK (horas > 0)
);

INSERT INTO clientes (nombre, email, telefono, tipo) VALUES
('Laura Medina', 'laura.medina@example.com', '+34 611 223 344', 'Particular'),
('Logistica Norte SL', 'flota@logisticanorte.es', '+34 944 102 030', 'Empresa'),
('Daniel Rivas', 'daniel.rivas@example.com', '+34 699 301 401', 'Particular'),
('EcoTaxi Madrid', 'mantenimiento@ecotaxi.es', '+34 910 450 770', 'Empresa');

INSERT INTO vehiculos (id_cliente, marca, modelo, matricula, anio, estado) VALUES
(1, 'Toyota', 'Corolla', '7832KLM', 2019, 'Diagnosticando'),
(2, 'Ford', 'Transit', '4411LNX', 2021, 'En reparacion'),
(3, 'Seat', 'Leon', '1298JCV', 2017, 'Listo'),
(4, 'Hyundai', 'Ioniq', '9031MBD', 2023, 'Recepcionado');

INSERT INTO piezas (nombre, referencia, stock, precio) VALUES
('Filtro de aceite', 'FLT-ACE-01', 18, 12.90),
('Pastillas de freno delanteras', 'BRK-DEL-22', 6, 48.50),
('Bateria 12V AGM', 'BAT-AGM-70', 2, 149.99),
('Sensor OBD lambda', 'SNS-LMB-9', 0, 83.40);

INSERT INTO reparaciones (id_vehiculo, id_pieza, descripcion, horas, estado) VALUES
(1, 4, 'Lectura de errores OBD y revision de mezcla de combustible.', 1.50, 'En curso'),
(2, 2, 'Sustitucion de pastillas delanteras y comprobacion de discos.', 2.25, 'En curso'),
(3, 1, 'Mantenimiento anual con cambio de aceite y filtros.', 1.75, 'Finalizada');
