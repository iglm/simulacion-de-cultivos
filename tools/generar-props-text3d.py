#!/usr/bin/env python3
"""Genera props-text3d.js desde Text3D Engine (motor propio, MIT).

La geometría queda horneada en el repo: el juego NO depende del motor
en tiempo de ejecución, no descarga nada y funciona 100 % offline.
Este script solo se corre al regenerar los props, con una copia local
del motor:

    python3 tools/generar-props-text3d.py --motor ~/workspace/text3d-engine

Autor: Lucas Mateo Tabares Franco. Licencia MIT (igual que el juego
y que Text3D Engine, https://github.com/iglm/text3d-engine).
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

# DSL paramétrico de cada prop. Cambiar un número aquí y regenerar
# cambia la pieza en el juego: esa es la gracia del motor por texto.
PROPS = {
    "casa": "casa(ancho=6, fondo=5) | rotar(grados=180)",  # puerta/ventanas hacia la cámara
    "bodega": "casa(ancho=5, fondo=4, alto=2.4) | seleccionar(techo) | pintar(color=cafe) | rotar(grados=180)",
    "beneficiadero": "beneficiadero(ancho=6.4, fondo=4.6)",
    "vivero": "vivero(ancho=5.2, fondo=3.6, filas=2)",
    "tanque": "tanque(radio=1.0, alto=2.0)",
    "cerca": "cerca(largo=9, postes=5)",
}


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--motor", required=True,
                    help="ruta local al repo text3d-engine")
    ap.add_argument("--salida", default=str(
        Path(__file__).resolve().parent.parent / "props-text3d.js"))
    args = ap.parse_args()

    sys.path.insert(0, str(Path(args.motor).expanduser()))
    from text3d_engine import build  # noqa: E402

    salida = {}
    for nombre, dsl in PROPS.items():
        mesh = build(dsl)
        info = mesh.inspect()
        if info["problemas"]:
            raise SystemExit(f"{nombre}: malla con problemas {info['problemas']}")
        colores: list[str] = []
        partes: list[str] = []
        tris = []
        for t in mesh.triangles:
            if t.color not in colores:
                colores.append(t.color)
            if t.part not in partes:
                partes.append(t.part)
            coords = [round(v, 3) for p in (t.a, t.b, t.c) for v in p]
            tris.append(coords + [colores.index(t.color), partes.index(t.part)])
        salida[nombre] = {
            "dsl": dsl,
            "tamano_m": info["tamano_m"],
            "colores": colores,
            "partes": partes,
            "tris": tris,
        }
        print(f"{nombre}: {len(tris)} triángulos, partes {partes}")

    cuerpo = json.dumps(salida, ensure_ascii=False, separators=(",", ":"))
    texto = (
        '"use strict";\n'
        "/* Props paramétricos generados con Text3D Engine (motor propio,\n"
        "   licencia MIT, autor Lucas Mateo Tabares Franco).\n"
        "   Geometría horneada: el juego no depende del motor ni de red.\n"
        "   Regenerar: python3 tools/generar-props-text3d.py --motor <ruta>\n"
        "   Cada triángulo: [x1,y1,z1,x2,y2,z2,x3,y3,z3,colorIdx,parteIdx]\n"
        "   en metros (x este, y norte, z arriba). */\n"
        f"const PROPS_TEXT3D={cuerpo};\n"
        'if(typeof module!=="undefined"&&module.exports)module.exports=PROPS_TEXT3D;\n'
    )
    Path(args.salida).write_text(texto, encoding="utf-8")
    total = sum(len(p["tris"]) for p in salida.values())
    print(f"OK {args.salida}: {len(salida)} props, {total} triángulos, "
          f"{len(texto)} bytes")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
