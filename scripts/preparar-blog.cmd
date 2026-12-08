@echo off
rem Prepara el blog: dependencias, tablas en la base de datos e importacion desde
rem la exportacion de WordPress en .import\wordpress-export.xml
rem Doble clic sobre este archivo (o ejecutalo desde la raiz del proyecto).
setlocal
cd /d "%~dp0.."

echo.
echo === 1/4 Instalando dependencias...
call npm install || goto :error

echo.
echo === 2/4 Creando las tablas del blog (Prisma)...
rem migrate deploy aplica las migraciones pendientes sin shadow DB y nunca resetea.
call npx prisma migrate deploy || goto :error
call npx prisma generate || goto :error

echo.
echo === 3/4 Prueba (procesa el XML sin escribir en la base de datos)...
call npm run blog:importar -- --prueba || goto :error

echo.
echo === 4/4 Importando los articulos y copiando las imagenes (varios minutos)...
call npm run blog:importar || goto :error

echo.
echo === Listo. Ejecuta "npm run dev" y abre http://localhost:3000/blog
echo     Borra tambien src\app\(public)\blog\_components\contenido.ts (ya no se usa).
pause
exit /b 0

:error
echo.
echo *** Algo ha fallado. Copia lo que aparece arriba y pegalo en el chat.
pause
exit /b 1
