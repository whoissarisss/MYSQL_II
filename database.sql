CREATE DATABASE IF NOT EXISTS cozy_cafe_procedimientos;
USE cozy_cafe_procedimientos;

CREATE TABLE IF NOT EXISTS productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  estado VARCHAR(50) NOT NULL,
  precio DECIMAL(10,2) NOT NULL DEFAULT 0,
  stock INT NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS ventas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_id INT NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);
INSERT INTO productos(nombre,estado,precio,stock) VALUES
('Cappuccino de vainilla','disponible',8500,32),
('Latte de caramelo','disponible',9000,28),
('Americano clásico','agotado',6500,0),
('Mocha de chocolate','disponible',9500,24);
INSERT INTO clientes(nombre,email) VALUES
('Sofía','sofia@correo.com'),('Valentina','valentina@correo.com'),('Camila','camila@correo.com');

-- Los procedimientos se practican durante el curso.
