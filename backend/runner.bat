
powershell -Command "Start-Process powershell -ArgumentList '-NoExit', '-Command', 'cd auth_ms | pnpm start:dev'"
powershell -Command "Start-Process powershell -ArgumentList '-NoExit', '-Command', 'cd gateway | pnpm start:dev'"
powershell -Command "Start-Process powershell -ArgumentList '-NoExit', '-Command', 'cd like_ms | pnpm start:dev'"
powershell -Command "Start-Process powershell -ArgumentList '-NoExit', '-Command', 'cd match_ms | pnpm start:dev'"
powershell -Command "Start-Process powershell -ArgumentList '-NoExit', '-Command', 'cd chat_ms | pnpm start:dev'"