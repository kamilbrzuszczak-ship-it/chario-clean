#!/usr/bin/env python3
"""
Serwer podglądowy bez zależności — awaryjny zamiennik `npm run dev`
na maszynach bez Node.js.

Strona jest czystym HTML/CSS/JS bez importów bare-module, więc przeglądarka
poradzi sobie z nią bez bundlera. Jedyne, co trzeba odtworzyć z Vite,
to zachowanie katalogu `public/`: jego zawartość ma być dostępna
pod rootem (`public/img/a.jpg` → `/img/a.jpg`).

    python3 scripts/dev-server.py [port]

Do produkcji nadal używaj `npm run build`.
"""

import http.server
import os
import socketserver
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5173


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def translate_path(self, path):
        resolved = Path(super().translate_path(path))

        # Zasób nie istnieje w roocie projektu? Poszukaj go w public/,
        # dokładnie tak jak robi to serwer deweloperski Vite.
        if not resolved.exists():
            relative = resolved.relative_to(ROOT) if ROOT in resolved.parents else None
            if relative is not None:
                candidate = PUBLIC / relative
                if candidate.exists():
                    return str(candidate)

        return str(resolved)

    def end_headers(self):
        # Podgląd ma pokazywać bieżący stan plików, nie wersję z cache.
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, fmt, *args):
        status = args[1] if len(args) > 1 else ''
        mark = '·' if str(status).startswith('2') else '✗'
        sys.stderr.write(f'  {mark} {args[0]}  {status}\n')


if __name__ == '__main__':
    os.chdir(ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(('127.0.0.1', PORT), Handler) as httpd:
        print(f'\n  Chario — podgląd na http://localhost:{PORT}\n')
        print(f'  root:   {ROOT}')
        print(f'  public: {PUBLIC}  → mapowane na /\n')
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print('\n  zatrzymano\n')
