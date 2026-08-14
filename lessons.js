const LESSONS = [
  {
    id: 1,
    title: "Introducción a los Procedimientos Almacenados",
    icon: "☕",
    lessons: [{
      id: "1-1",
      title: "Introducción a los Procedimientos Almacenados",
      what: "Qué son los procedimientos almacenados, cómo se guardan en el servidor y cómo funcionan como una receta de instrucciones SQL.",
      why: "El material destaca eficiencia, optimización y seguridad.",
      syntax: "DELIMITER //\nCREATE PROCEDURE saludarCafe()\nBEGIN\n    SELECT '¡Bienvenida a Cozy Café!' AS mensaje;\nEND //\nDELIMITER ;",
      example: "DELIMITER //\nCREATE PROCEDURE saludarCafe()\nBEGIN\n    SELECT '¡Bienvenida a Cozy Café!' AS mensaje;\nEND //\nDELIMITER ;",
      explanation: "En MySQL el procedimiento queda almacenado y se puede invocar por su nombre.",
      exercise: {
        prompt: "Crea un procedimiento HolaCafe que devuelva el texto 'Hola, café'.",
        solution: "DELIMITER //\nCREATE PROCEDURE HolaCafe()\nBEGIN\n    SELECT 'Hola, café' AS mensaje;\nEND //\nDELIMITER ;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 2,
    title: "Características y aplicaciones",
    icon: "🌸",
    lessons: [{
      id: "2-1",
      title: "Características y aplicaciones",
      what: "Precompilación, parametrización, encapsulamiento, transacciones y seguridad.",
      why: "Los procedimientos también ayudan con automatización, integridad, mantenimiento y reportes.",
      syntax: "CREATE PROCEDURE resumenCafe()\nBEGIN\n    SELECT 'Lógica encapsulada' AS concepto;\nEND",
      example: "CREATE PROCEDURE resumenCafe()\nBEGIN\n    SELECT 'Lógica encapsulada' AS concepto;\nEND",
      explanation: "El procedimiento centraliza una operación y la expone mediante una llamada.",
      exercise: {
        prompt: "Crea un procedimiento estadoCafe que devuelva 'Abierto'.",
        solution: "DELIMITER //\nCREATE PROCEDURE estadoCafe()\nBEGIN\n    SELECT 'Abierto' AS estado;\nEND //\nDELIMITER ;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 3,
    title: "Ventajas",
    icon: "🍰",
    lessons: [{
      id: "3-1",
      title: "Ventajas",
      what: "Modularidad, rendimiento, seguridad y mantenibilidad.",
      why: "Separar operaciones en procedimientos permite centralizar reglas y reducir repetición.",
      syntax: "CREATE PROCEDURE RegistrarCliente()\nBEGIN\n    -- lógica de clientes\nEND",
      example: "CREATE PROCEDURE RealizarVenta()\nBEGIN\n    -- lógica de ventas\nEND",
      explanation: "Cada procedimiento puede representar un módulo con una responsabilidad concreta.",
      exercise: {
        prompt: "Escribe los encabezados de RegistrarCliente y RealizarVenta.",
        solution: "CREATE PROCEDURE RegistrarCliente()\nBEGIN\n    -- lógica de clientes\nEND;\n\nCREATE PROCEDURE RealizarVenta()\nBEGIN\n    -- lógica de ventas\nEND;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 4,
    title: "Estructura básica",
    icon: "🧱",
    lessons: [{
      id: "4-1",
      title: "Estructura básica",
      what: "La estructura general de CREATE PROCEDURE, parámetros, BEGIN, END y DELIMITER.",
      why: "Con esta estructura puedes leer y construir los procedimientos del curso.",
      syntax: "DELIMITER //\nCREATE PROCEDURE nombre_procedimiento ([parámetros])\nBEGIN\n    -- Declaraciones SQL\nEND //\nDELIMITER ;",
      example: "DELIMITER //\nCREATE PROCEDURE MostrarMenu()\nBEGIN\n    SELECT 'Menú listo' AS mensaje;\nEND //\nDELIMITER ;",
      explanation: "DELIMITER cambia temporalmente el separador; CREATE PROCEDURE define el procedimiento y BEGIN/END su cuerpo.",
      exercise: {
        prompt: "Crea MostrarMenu con la estructura completa.",
        solution: "DELIMITER //\nCREATE PROCEDURE MostrarMenu()\nBEGIN\n    SELECT 'Menú listo' AS mensaje;\nEND //\nDELIMITER ;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 5,
    title: "Parámetros",
    icon: "🎀",
    lessons: [{
      id: "5-1",
      title: "Parámetros",
      what: "IN recibe datos, OUT devuelve un valor e INOUT recibe y devuelve un valor modificado.",
      why: "Los parámetros hacen que los procedimientos sean dinámicos y permiten comunicarse con variables de sesión.",
      syntax: "CREATE PROCEDURE ObtenerDetallesUsuario(IN userId INT)\nBEGIN\n    SELECT * FROM usuarios WHERE id = userId;\nEND;\n\nCREATE PROCEDURE ContarUsuarios(OUT totalUsuarios INT)\nBEGIN\n    SELECT COUNT(*) INTO totalUsuarios FROM usuarios;\nEND;\n\nCREATE PROCEDURE AumentarEdad(INOUT edadUsuario INT)\nBEGIN\n    SET edadUsuario = edadUsuario + 1;\nEND;",
      example: "SET @total = 0;\nCALL ContarUsuarios(@total);\nSELECT @total;\n\nSET @edad = 30;\nCALL AumentarEdad(@edad);\nSELECT @edad;",
      explanation: "IN entra, OUT recibe un resultado y INOUT puede modificar el valor recibido.",
      exercise: {
        prompt: "Crea AumentarEdad con un parámetro INOUT.",
        solution: "DELIMITER //\nCREATE PROCEDURE AumentarEdad(INOUT edadUsuario INT)\nBEGIN\n    SET edadUsuario = edadUsuario + 1;\nEND //\nDELIMITER ;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 6,
    title: "Configuración de procedimientos en MySQL",
    icon: "🛠️",
    lessons: [{
      id: "6-1",
      title: "Configuración de procedimientos en MySQL",
      what: "Preparar el entorno con CREATE DATABASE, USE, CREATE TABLE, INSERT, creación y ejecución de procedimientos.",
      why: "Primero se construyen las tablas y datos que utilizarán los procedimientos.",
      syntax: "CREATE DATABASE tienda;\nUSE tienda;\n\nCREATE TABLE productos (\n    id INT PRIMARY KEY,\n    nombre VARCHAR(100),\n    estado VARCHAR(50)\n);\n\nINSERT INTO productos VALUES (1,'Café','disponible');",
      example: "DELIMITER //\nCREATE PROCEDURE MostrarProductos()\nBEGIN\n    SELECT * FROM productos;\nEND //\nDELIMITER ;\n\nCALL MostrarProductos();",
      explanation: "La preparación y la ejecución del procedimiento son pasos distintos.",
      exercise: {
        prompt: "Crea productos y un procedimiento MostrarProductos que liste sus filas.",
        solution: "CREATE TABLE productos (\n    id INT PRIMARY KEY,\n    nombre VARCHAR(100),\n    estado VARCHAR(50)\n);\n\nDELIMITER //\nCREATE PROCEDURE MostrarProductos()\nBEGIN\n    SELECT * FROM productos;\nEND //\nDELIMITER ;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 7,
    title: "Procedimientos con IN",
    icon: "🔎",
    lessons: [{
      id: "7-1",
      title: "Procedimientos con IN",
      what: "Uso práctico de parámetros de entrada con obtenerProductosPorEstado.",
      why: "Permite reutilizar el mismo procedimiento para diferentes estados.",
      syntax: "CREATE PROCEDURE obtenerProductosPorEstado(IN nombre_estado VARCHAR(255))\nBEGIN\n    SELECT * FROM productos\n    WHERE estado = nombre_estado;\nEND;",
      example: "CALL obtenerProductosPorEstado('disponible');",
      explanation: "El valor 'disponible' entra como nombre_estado y se usa en WHERE.",
      exercise: {
        prompt: "Crea obtenerProductosPorEstado con un parámetro IN.",
        solution: "DELIMITER //\nCREATE PROCEDURE obtenerProductosPorEstado(IN nombre_estado VARCHAR(255))\nBEGIN\n    SELECT * FROM productos WHERE estado = nombre_estado;\nEND //\nDELIMITER ;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 8,
    title: "Procedimientos con OUT",
    icon: "📤",
    lessons: [{
      id: "8-1",
      title: "Procedimientos con OUT",
      what: "COUNT, INTO, OUT y variables de sesión mediante contarProductosPorEstado.",
      why: "OUT permite devolver el conteo calculado por el procedimiento.",
      syntax: "CREATE PROCEDURE contarProductosPorEstado(IN nombre_estado VARCHAR(255), OUT cantidad_disponibles INT)\nBEGIN\n    SELECT COUNT(*) INTO cantidad_disponibles\n    FROM productos WHERE estado = nombre_estado;\nEND;",
      example: "SET @cantidad_disponibles = 0;\nCALL contarProductosPorEstado('disponible', @cantidad_disponibles);\nSELECT @cantidad_disponibles AS ProductosDisponibles;",
      explanation: "COUNT calcula las filas y SELECT ... INTO coloca el resultado en OUT.",
      exercise: {
        prompt: "Crea contarProductosPorEstado con IN y OUT.",
        solution: "DELIMITER //\nCREATE PROCEDURE contarProductosPorEstado(IN nombre_estado VARCHAR(255), OUT cantidad_disponibles INT)\nBEGIN\n    SELECT COUNT(*) INTO cantidad_disponibles FROM productos WHERE estado = nombre_estado;\nEND //\nDELIMITER ;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 9,
    title: "Procedimientos con INOUT",
    icon: "💰",
    lessons: [{
      id: "9-1",
      title: "Procedimientos con INOUT",
      what: "Uso de DECLARE, SELECT ... INTO, SET e INOUT para acumular valores en venderProducto.",
      why: "INOUT es útil cuando un valor entra y sale modificado.",
      syntax: "CREATE PROCEDURE venderProducto(IN productoId INT, IN cantidad INT, INOUT beneficio DECIMAL(10,2))\nBEGIN\n    DECLARE precioProducto DECIMAL(10,2);\n    SELECT precio INTO precioProducto FROM productos WHERE id = productoId;\n    SET beneficio = beneficio + (precioProducto * cantidad);\nEND;",
      example: "SET @beneficio = 0;\nCALL venderProducto(1, 2, @beneficio);\nSELECT @beneficio;",
      explanation: "DECLARE crea una variable local; SELECT INTO obtiene el dato y SET actualiza INOUT.",
      exercise: {
        prompt: "Completa el núcleo de venderProducto para acumular precio por cantidad.",
        solution: "DECLARE precioProducto DECIMAL(10,2);\nSELECT precio INTO precioProducto FROM productos WHERE id = productoId;\nSET beneficio = beneficio + (precioProducto * cantidad);",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 10,
    title: "Eliminación de procedimientos",
    icon: "🗑️",
    lessons: [{
      id: "10-1",
      title: "Eliminación de procedimientos",
      what: "DROP PROCEDURE y cuándo utilizarlo.",
      why: "Permite eliminar un procedimiento que ya no se necesita o será reemplazado.",
      syntax: "DROP PROCEDURE nombre_procedimiento;",
      example: "DROP PROCEDURE IF EXISTS obtenerProductosPorEstado;",
      explanation: "IF EXISTS evita un error si el procedimiento no existe.",
      exercise: {
        prompt: "Elimina HolaCafe de forma segura.",
        solution: "DROP PROCEDURE IF EXISTS HolaCafe;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 11,
    title: "Ejemplos prácticos",
    icon: "🌎",
    lessons: [{
      id: "11-1",
      title: "Ejemplos prácticos",
      what: "Listar y contar ciudades de un país con INNER JOIN, IN, OUT, CALL y variables de salida.",
      why: "Los ejemplos muestran cómo combinar procedimientos con consultas relacionales.",
      syntax: "CREATE PROCEDURE ListarCiudadesDePais(IN nombrePais VARCHAR(100))\nBEGIN\n    SELECT c.nombre FROM ciudades c\n    INNER JOIN paises p ON c.pais_id = p.id\n    WHERE p.nombre = nombrePais;\nEND;",
      example: "CREATE PROCEDURE ContarCiudadesDePais(IN nombrePais VARCHAR(100), OUT totalCiudades INT)\nBEGIN\n    SELECT COUNT(*) INTO totalCiudades\n    FROM ciudades c INNER JOIN paises p ON c.pais_id = p.id\n    WHERE p.nombre = nombrePais;\nEND;",
      explanation: "INNER JOIN conecta ciudades con países; IN recibe el país y OUT devuelve el conteo.",
      exercise: {
        prompt: "Completa ContarCiudadesDePais usando IN y OUT.",
        solution: "CREATE PROCEDURE ContarCiudadesDePais(IN nombrePais VARCHAR(100), OUT totalCiudades INT)\nBEGIN\n    SELECT COUNT(*) INTO totalCiudades\n    FROM ciudades c INNER JOIN paises p ON c.pais_id = p.id\n    WHERE p.nombre = nombrePais;\nEND;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 12,
    title: "Estructuras de control",
    icon: "🔀",
    lessons: [{
      id: "12-1",
      title: "Estructuras de control",
      what: "Panorama de IF-THEN-ELSE, LOOP, REPEAT, WHILE y CASE dentro de procedimientos.",
      why: "Estas estructuras agregan lógica de programación a las instrucciones SQL.",
      syntax: "IF condicion THEN ... ELSE ... END IF;\n\nLOOP ... LEAVE ... END LOOP;\n\nREPEAT ... UNTIL condicion END REPEAT;\n\nWHILE condicion DO ... END WHILE;\n\nCASE WHEN ... THEN ... ELSE ... END CASE;",
      example: "IF, LOOP, REPEAT, WHILE y CASE se eligen según la lógica requerida.",
      explanation: "Cada estructura tiene una sintaxis y un momento de uso específico.",
      exercise: {
        prompt: "Escribe una línea que represente cada estructura de control.",
        solution: "IF ... END IF;\nLOOP ... LEAVE ... END LOOP;\nREPEAT ... UNTIL ... END REPEAT;\nWHILE ... END WHILE;\nCASE ... END CASE;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 13,
    title: "IF-THEN-ELSE",
    icon: "🧠",
    lessons: [{
      id: "13-1",
      title: "IF-THEN-ELSE",
      what: "IF-THEN-ELSE mediante ClasificarUsuario y VerificarSaldo con OUT.",
      why: "IF permite tomar decisiones según un valor.",
      syntax: "IF userAge >= 18 THEN\n    SET categoria = 'Adulto';\nELSE\n    SET categoria = 'Menor';\nEND IF;",
      example: "CREATE PROCEDURE ClasificarUsuario(IN userAge INT, OUT categoria VARCHAR(30))\nBEGIN\n    IF userAge >= 18 THEN SET categoria = 'Adulto';\n    ELSE SET categoria = 'Menor';\n    END IF;\nEND;",
      explanation: "IF evalúa la condición y ejecuta THEN o ELSE.",
      exercise: {
        prompt: "Crea VerificarSaldo con OUT estado.",
        solution: "DELIMITER //\nCREATE PROCEDURE VerificarSaldo(IN saldo DECIMAL(10,2), OUT estado VARCHAR(30))\nBEGIN\n    IF saldo >= 0 THEN SET estado = 'Suficiente';\n    ELSE SET estado = 'Negativo';\n    END IF;\nEND //\nDELIMITER ;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 14,
    title: "LOOP",
    icon: "🔁",
    lessons: [{
      id: "14-1",
      title: "LOOP",
      what: "LOOP, etiquetas, LEAVE y condición de salida mediante AumentarSalario y ContarHastaDiez.",
      why: "LOOP repite hasta que una condición ejecute LEAVE.",
      syntax: "contador_loop: LOOP\n    SET contador = contador + 1;\n    IF contador >= 10 THEN\n        LEAVE contador_loop;\n    END IF;\nEND LOOP contador_loop;",
      example: "DELIMITER //\nCREATE PROCEDURE ContarHastaDiez()\nBEGIN\n    DECLARE contador INT DEFAULT 0;\n    contar: LOOP\n        SET contador = contador + 1;\n        IF contador >= 10 THEN LEAVE contar; END IF;\n    END LOOP contar;\n    SELECT contador;\nEND //\nDELIMITER ;",
      explanation: "La etiqueta identifica el LOOP y LEAVE rompe el ciclo.",
      exercise: {
        prompt: "Escribe un LOOP que termine cuando contador llegue a 5.",
        solution: "contador_loop: LOOP\n    SET contador = contador + 1;\n    IF contador >= 5 THEN LEAVE contador_loop; END IF;\nEND LOOP contador_loop;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 15,
    title: "REPEAT",
    icon: "🔄",
    lessons: [{
      id: "15-1",
      title: "REPEAT",
      what: "REPEAT ... UNTIL con AumentarSalarios y ContadorRepeat.",
      why: "REPEAT ejecuta el bloque al menos una vez y evalúa la condición al final.",
      syntax: "REPEAT\n    SET contador = contador + 1;\nUNTIL contador >= 10\nEND REPEAT;",
      example: "DELIMITER //\nCREATE PROCEDURE ContadorRepeat()\nBEGIN\n    DECLARE contador INT DEFAULT 0;\n    REPEAT SET contador = contador + 1;\n    UNTIL contador >= 10 END REPEAT;\n    SELECT contador;\nEND //\nDELIMITER ;",
      explanation: "Primero se ejecuta el cuerpo y después se evalúa UNTIL.",
      exercise: {
        prompt: "Crea un contador que llegue a 5 usando REPEAT.",
        solution: "REPEAT\n    SET contador = contador + 1;\nUNTIL contador >= 5\nEND REPEAT;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 16,
    title: "WHILE",
    icon: "⏳",
    lessons: [{
      id: "16-1",
      title: "WHILE",
      what: "WHILE condicion DO ... END WHILE con ContarEmpleadosAltosSalarios y ContadorWhile.",
      why: "WHILE comprueba la condición antes de cada repetición.",
      syntax: "WHILE contador < 10 DO\n    SET contador = contador + 1;\nEND WHILE;",
      example: "DELIMITER //\nCREATE PROCEDURE ContadorWhile()\nBEGIN\n    DECLARE contador INT DEFAULT 0;\n    WHILE contador < 10 DO\n        SET contador = contador + 1;\n    END WHILE;\n    SELECT contador;\nEND //\nDELIMITER ;",
      explanation: "Si la condición es falsa al principio, el cuerpo no se ejecuta.",
      exercise: {
        prompt: "Escribe un WHILE que aumente contador mientras sea menor que 5.",
        solution: "WHILE contador < 5 DO\n    SET contador = contador + 1;\nEND WHILE;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 17,
    title: "CASE",
    icon: "🎯",
    lessons: [{
      id: "17-1",
      title: "CASE",
      what: "CASE para asignar categorías con AsignarCategoriaSalario y AsignarDescuento, incluyendo CURSOR, FETCH y handlers cuando aparecen.",
      why: "CASE selecciona una acción entre varias condiciones.",
      syntax: "CASE\n    WHEN salario >= 5000000 THEN SET categoria = 'Alto';\n    WHEN salario >= 2500000 THEN SET categoria = 'Medio';\n    ELSE SET categoria = 'Bajo';\nEND CASE;",
      example: "DELIMITER //\nCREATE PROCEDURE AsignarDescuento(IN salario DECIMAL(10,2), OUT descuento INT)\nBEGIN\n    CASE\n      WHEN salario >= 5000000 THEN SET descuento = 20;\n      WHEN salario >= 2500000 THEN SET descuento = 10;\n      ELSE SET descuento = 5;\n    END CASE;\nEND //\nDELIMITER ;",
      explanation: "CASE evalúa los WHEN en orden. El material también relaciona esta sección con CURSOR, FETCH, CONTINUE HANDLER, OPEN y CLOSE.",
      exercise: {
        prompt: "Crea un CASE que asigne 20, 10 o 5 según el salario.",
        solution: "CASE\n    WHEN salario >= 5000000 THEN SET descuento = 20;\n    WHEN salario >= 2500000 THEN SET descuento = 10;\n    ELSE SET descuento = 5;\nEND CASE;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 18,
    title: "Manejo de errores",
    icon: "🛡️",
    lessons: [{
      id: "18-1",
      title: "Manejo de errores",
      what: "Por qué manejar errores y cómo declarar DECLARE HANDLER con CONTINUE o EXIT.",
      why: "El manejo de errores permite decidir qué ocurre ante una condición inesperada.",
      syntax: "DECLARE CONTINUE HANDLER FOR SQLEXCEPTION\nBEGIN\n    -- manejar el error\nEND;",
      example: "DECLARE EXIT HANDLER FOR SQLEXCEPTION\nBEGIN\n    -- manejar el error y salir\nEND;",
      explanation: "CONTINUE permite continuar; EXIT abandona el bloque actual.",
      exercise: {
        prompt: "Escribe un CONTINUE HANDLER para SQLEXCEPTION.",
        solution: "DECLARE CONTINUE HANDLER FOR SQLEXCEPTION\nBEGIN\n    -- manejar el error\nEND;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 19,
    title: "HANDLER para errores específicos",
    icon: "🚨",
    lessons: [{
      id: "19-1",
      title: "HANDLER para errores específicos",
      what: "DECLARE EXIT HANDLER FOR 1062 con el ejemplo InsertarUsuario.",
      why: "El código 1062 identifica una entrada duplicada en MySQL.",
      syntax: "DECLARE EXIT HANDLER FOR 1062\nBEGIN\n    -- manejar duplicado\nEND;",
      example: "DELIMITER //\nCREATE PROCEDURE InsertarUsuario(IN pEmail VARCHAR(100))\nBEGIN\n    DECLARE EXIT HANDLER FOR 1062\n    BEGIN\n        SELECT 'Usuario duplicado' AS mensaje;\n    END;\n    INSERT INTO usuarios(email) VALUES (pEmail);\nEND //\nDELIMITER ;",
      explanation: "El handler se activa específicamente para el código 1062.",
      exercise: {
        prompt: "Completa un handler EXIT para el error 1062.",
        solution: "DECLARE EXIT HANDLER FOR 1062\nBEGIN\n    SELECT 'Usuario duplicado' AS mensaje;\nEND;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 20,
    title: "SQLEXCEPTION",
    icon: "🔐",
    lessons: [{
      id: "20-1",
      title: "SQLEXCEPTION",
      what: "DECLARE EXIT HANDLER FOR SQLEXCEPTION con START TRANSACTION, COMMIT y ROLLBACK.",
      why: "Protege la integridad de los datos cuando una operación falla.",
      syntax: "DECLARE EXIT HANDLER FOR SQLEXCEPTION\nBEGIN\n    ROLLBACK;\nEND;\n\nSTART TRANSACTION;\nUPDATE usuarios SET email = newEmail WHERE id = userId;\nCOMMIT;",
      example: "DELIMITER //\nCREATE PROCEDURE ActualizarUsuario(IN userId INT, IN newEmail VARCHAR(100))\nBEGIN\n    DECLARE EXIT HANDLER FOR SQLEXCEPTION\n    BEGIN ROLLBACK; END;\n    START TRANSACTION;\n    UPDATE usuarios SET email = newEmail WHERE id = userId;\n    COMMIT;\nEND //\nDELIMITER ;",
      explanation: "Si ocurre una excepción se ejecuta ROLLBACK; si todo sale bien, COMMIT confirma.",
      exercise: {
        prompt: "Escribe START TRANSACTION, UPDATE y COMMIT junto con un handler ROLLBACK.",
        solution: "DECLARE EXIT HANDLER FOR SQLEXCEPTION\nBEGIN ROLLBACK; END;\nSTART TRANSACTION;\nUPDATE usuarios SET email = newEmail WHERE id = userId;\nCOMMIT;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 21,
    title: "Delimitadores",
    icon: "🧩",
    lessons: [{
      id: "21-1",
      title: "Delimitadores",
      what: "DELIMITER //, CREATE PROCEDURE ... END // y restauración de DELIMITER ;.",
      why: "El delimitador evita que los punto y coma internos terminen el procedimiento antes de tiempo.",
      syntax: "DELIMITER //\nCREATE PROCEDURE MiProcedimiento()\nBEGIN\n    -- varias declaraciones\nEND //\nDELIMITER ;",
      example: "DELIMITER //\nCREATE PROCEDURE MiProcedimiento()\nBEGIN\n    SELECT 'Ejemplo';\nEND //\nDELIMITER ;",
      explanation: "DELIMITER cambia el separador, END // marca el final y DELIMITER ; lo restaura.",
      exercise: {
        prompt: "Escribe un procedimiento con delimitador // y restáuralo al final.",
        solution: "DELIMITER //\nCREATE PROCEDURE PruebaDelimitador()\nBEGIN\n    SELECT 'OK';\nEND //\nDELIMITER ;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 22,
    title: "Llamadas con CALL",
    icon: "📞",
    lessons: [{
      id: "22-1",
      title: "Llamadas con CALL",
      what: "CALL sin parámetros y CALL con IN, OUT e INOUT, además de SET @variable y SELECT @variable.",
      why: "CALL ejecuta el procedimiento y las variables de sesión reciben o modifican valores.",
      syntax: "CALL nombre_del_procedimiento();\n\nSET @total = 0;\nCALL ContarUsuarios(@total);\nSELECT @total;",
      example: "SET @edad = 30;\nCALL AumentarEdad(@edad);\nSELECT @edad;",
      explanation: "IN recibe un valor; OUT escribe en una variable; INOUT puede modificar la variable.",
      exercise: {
        prompt: "Escribe una llamada a AumentarEdad usando @edad.",
        solution: "SET @edad = 30;\nCALL AumentarEdad(@edad);\nSELECT @edad;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  },
  {
    id: 23,
    title: "Modularidad",
    icon: "🧁",
    lessons: [{
      id: "23-1",
      title: "Modularidad",
      what: "Modularidad en bases de datos con Productos, Clientes y Ventas.",
      why: "Cada procedimiento puede ser un módulo independiente con una responsabilidad clara.",
      syntax: "CREATE PROCEDURE AñadirProducto(...)\nBEGIN\n    ...\nEND;\n\nCREATE PROCEDURE RegistrarCliente(...)\nBEGIN\n    ...\nEND;\n\nCREATE PROCEDURE RealizarVenta(...)\nBEGIN\n    ...\nEND;",
      example: "-- AñadirProducto → productos\n-- RegistrarCliente → clientes\n-- RealizarVenta → ventas",
      explanation: "El ejemplo del documento separa Productos, Clientes y Ventas en módulos independientes.",
      exercise: {
        prompt: "Crea los encabezados de AñadirProducto, RegistrarCliente y RealizarVenta.",
        solution: "CREATE PROCEDURE AñadirProducto(...)\nBEGIN\n    ...\nEND;\n\nCREATE PROCEDURE RegistrarCliente(...)\nBEGIN\n    ...\nEND;\n\nCREATE PROCEDURE RealizarVenta(...)\nBEGIN\n    ...\nEND;",
        hint: "Revisa la sintaxis del ejemplo del nivel y asegúrate de mantener las palabras clave de MySQL."
      }
    }]
  }
];
