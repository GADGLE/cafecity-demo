"""Genera registro-consultas.xlsx desde formulario-config.json.

La hoja usa las MISMAS listas que el formulario, así que lo que anota la tienda
se compara directamente con lo que llega por la web. Sin datos personales.

Uso: python3 scripts/generar-registro.py [--filas-de-prueba]
"""
import json
import sys
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

RAIZ = Path(__file__).resolve().parent.parent
cfg = json.loads((RAIZ / "formulario-config.json").read_text(encoding="utf-8"))
cal = cfg["calificacion"]

FILAS = 1000
CANALES = ["WhatsApp", "Formulario web", "Correo", "Teléfono", "Recomendación", "Otro"]
SEGMENTOS = [s["nombre"] for s in cfg["segmentos"]] + ["Otro"]
ESTADOS = ["Nueva", "Muestra o degustación", "Cotizada", "Ganada", "Perdida", "Descartada"]
VALORES = ["Sin cotizar", "Menos de S/ 200", "S/ 200 a 500", "S/ 500 a 1,500", "Más de S/ 1,500"]
MOTIVOS = ["Precio", "Plazo", "Eligió a otro proveedor", "El cliente no respondió",
           "Pedido cancelado", "No es nuestro tipo de pedido", "Otro"]

COLUMNAS = [
    ("Fecha", None, 12),
    ("Canal", CANALES, 16),
    ("Página de origen", None, 30),
    (cal["tipo_cliente"]["etiqueta"], cal["tipo_cliente"]["opciones"], 24),
    (cal["volumen"]["etiqueta"], cal["volumen"]["opciones"], 28),
    (cal["uso"]["etiqueta"], cal["uso"]["opciones"], 26),
    (cal["plazo"]["etiqueta"], cal["plazo"]["opciones"], 18),
    ("Segmento", SEGMENTOS, 26),
    ("Estado", ESTADOS, 20),
    ("Valor aproximado", VALORES, 18),
    ("Motivo si se perdió", MOTIVOS, 26),
    ("Notas (sin nombres, teléfonos ni correos)", None, 40),
]
CAFE = PatternFill("solid", fgColor="5A2E0E")
VINO = PatternFill("solid", fgColor="6B1A17")
CREMA = PatternFill("solid", fgColor="F6ECE1")
BLANCO = Font(color="FFFFFF", bold=True)

wb = Workbook()

# ---------- Instrucciones ----------
ins = wb.active
ins.title = "Instrucciones"
texto = [
    ("Registro de consultas · Cafecity (demo)", True),
    ("Una fila por consulta, de cualquier canal. Un minuto por consulta.", False),
    ("", False),
    ("1. Anota la fecha y el canal por el que llegó (WhatsApp, formulario, correo, teléfono…).", False),
    ("2. «Página de origen»: copia lo que dice el mensaje («Escribo desde la página …») o escribe «no indicada».", False),
    ("3. Tipo de cliente, consumo, uso y plazo: las mismas opciones del formulario de la web.", False),
    ("4. Actualiza el «Estado» cuando cambie: Nueva → Cotizada → Ganada o Perdida.", False),
    ("5. No escribas nombres, teléfonos ni correos: este archivo es para contar, no para contactar.", False),
    ("", False),
    ("La hoja «Resumen» cuenta solo: cuántas consultas llegaron por canal, consumo, tipo y segmento,", False),
    ("cuántas se cotizaron (Cotizada + Ganada + Perdida) y la tasa de cierre (ganadas ÷ cotizadas).", False),
    ("", False),
    (f"Generado desde formulario-config.json ({cfg['generado_desde']}). Prioridad «{cfg['etiqueta_prioridad']}»: "
     + ", ".join(cfg["prioritarios"]) + ".", False),
]
for i, (t, negrita) in enumerate(texto, start=1):
    c = ins.cell(row=i, column=1, value=t)
    c.font = Font(bold=negrita, size=14 if negrita else 11)
ins.column_dimensions["A"].width = 110

# ---------- Listas (oculta) ----------
lst = wb.create_sheet("Listas")
for j, (nombre, opciones, _) in enumerate(COLUMNAS, start=1):
    if not opciones:
        continue
    lst.cell(row=1, column=j, value=nombre)
    for i, o in enumerate(opciones, start=2):
        lst.cell(row=i, column=j, value=o)
lst.sheet_state = "hidden"

# ---------- Consultas ----------
con = wb.create_sheet("Consultas", 1)
for j, (nombre, opciones, ancho) in enumerate(COLUMNAS, start=1):
    c = con.cell(row=1, column=j, value=nombre)
    c.font = BLANCO
    c.fill = CAFE
    c.alignment = Alignment(wrap_text=True, vertical="center")
    con.column_dimensions[get_column_letter(j)].width = ancho
    if opciones:
        col = get_column_letter(j)
        dv = DataValidation(type="list", formula1=f"=Listas!${col}$2:${col}${len(opciones) + 1}",
                            allow_blank=True, showErrorMessage=True,
                            errorTitle="Opción no válida", error="Elige una opción de la lista.")
        con.add_data_validation(dv)
        dv.add(f"{col}2:{col}{FILAS + 1}")
con.row_dimensions[1].height = 34
con.freeze_panes = "A2"
con.auto_filter.ref = f"A1:{get_column_letter(len(COLUMNAS))}{FILAS + 1}"
for r in range(2, FILAS + 2):
    con.cell(row=r, column=1).number_format = "DD/MM/YYYY"

if "--filas-de-prueba" in sys.argv:
    import datetime as dt
    prueba = [
        ["WhatsApp", "Café para cafeterías y restaurantes", "Cafetería", "De 5 a 15 kg al mes", "Espresso y bebidas con leche", "Este mes", "Cafeterías y restaurantes", "Ganada", "S/ 500 a 1,500", None],
        ["Formulario web", "Contacto", "Oficina o empresa", "De 2 a 5 kg al mes", "Cafetera de filtro", "En 1 a 3 meses", "Oficinas y empresas", "Cotizada", "S/ 200 a 500", None],
        ["Formulario web", "Café para oficinas y empresas", "Oficina o empresa", "Pedido único (regalos o evento)", "Regalo", "Esta semana", "Oficinas y empresas", "Perdida", "S/ 200 a 500", "Precio"],
        ["WhatsApp", "Villa Rica Honey", "Persona (regalo o evento)", "Menos de 2 kg al mes", None, None, "Para tu casa", "Nueva", "Sin cotizar", None],
        ["Correo", "no indicada", "Restaurante u hotel", "Más de 15 kg al mes", "Espresso y bebidas con leche", "Este mes", "Cafeterías y restaurantes", "Ganada", "Más de S/ 1,500", None],
        [None, "no indicada", "Cafetería", None, None, None, None, "Descartada", "Sin cotizar", None],
    ]
    for i, fila in enumerate(prueba, start=2):
        con.cell(row=i, column=1, value=dt.date(2026, 12, i))
        for j, v in enumerate(fila, start=2):
            con.cell(row=i, column=j, value=v)

# ---------- Resumen ----------
res = wb.create_sheet("Resumen", 2)
res.column_dimensions["A"].width = 36
for col in "BCDE":
    res.column_dimensions[col].width = 16
R = f"Consultas!$A$2:$A${FILAS + 1}"


def rango(n):
    col = get_column_letter(n)
    return f"Consultas!${col}$2:${col}${FILAS + 1}"


ESTADO = rango(9)
fila = 1
res.cell(row=fila, column=1, value="Resumen del registro de consultas").font = Font(bold=True, size=14)
fila += 1
res.cell(row=fila, column=1, value="Llegaron a cotización = Cotizada + Ganada + Perdida. Tasa = ganadas ÷ cotizadas.")
fila += 2


def bloque(titulo, col, opciones):
    global fila
    for j, h in enumerate([titulo, "Consultas", "Llegaron a cotización", "Ganadas", "Tasa de cierre"], start=1):
        c = res.cell(row=fila, column=j, value=h)
        c.font = BLANCO
        c.fill = VINO
    fila += 1
    rg = rango(col)
    inicio = fila
    for o in opciones:
        res.cell(row=fila, column=1, value=o)
        res.cell(row=fila, column=2, value=f'=COUNTIFS({rg},$A{fila})')
        res.cell(row=fila, column=3, value=(f'=COUNTIFS({rg},$A{fila},{ESTADO},"Cotizada")'
                                            f'+COUNTIFS({rg},$A{fila},{ESTADO},"Ganada")'
                                            f'+COUNTIFS({rg},$A{fila},{ESTADO},"Perdida")'))
        res.cell(row=fila, column=4, value=f'=COUNTIFS({rg},$A{fila},{ESTADO},"Ganada")')
        c = res.cell(row=fila, column=5, value=f'=IF(C{fila}=0,"—",D{fila}/C{fila})')
        c.number_format = "0%"
        fila += 1
    res.cell(row=fila, column=1, value="Total").font = Font(bold=True)
    for j in (2, 3, 4):
        L = get_column_letter(j)
        res.cell(row=fila, column=j, value=f"=SUM({L}{inicio}:{L}{fila - 1})").font = Font(bold=True)
    c = res.cell(row=fila, column=5, value=f'=IF(C{fila}=0,"—",D{fila}/C{fila})')
    c.number_format = "0%"
    c.font = Font(bold=True)
    for r in range(inicio, fila + 1):
        res.cell(row=r, column=1).fill = CREMA if (r - inicio) % 2 == 0 else PatternFill()
    fila += 2


bloque("Canal", 2, CANALES)
bloque(cal["volumen"]["etiqueta"], 5, cal["volumen"]["opciones"])
bloque(cal["tipo_cliente"]["etiqueta"], 4, cal["tipo_cliente"]["opciones"])
bloque("Segmento", 8, SEGMENTOS)

res.cell(row=fila, column=1, value="Falta anotar").font = Font(bold=True)
fila += 1
res.cell(row=fila, column=1, value="Consultas sin canal")
res.cell(row=fila, column=2, value=f'=COUNTIFS({R},"<>",{rango(2)},"")')
fila += 1
res.cell(row=fila, column=1, value="Consultas sin consumo")
res.cell(row=fila, column=2, value=f'=COUNTIFS({R},"<>",{rango(5)},"")')

destino = RAIZ / ("registro-consultas-prueba.xlsx" if "--filas-de-prueba" in sys.argv else "registro-consultas.xlsx")
wb.save(destino)
print(f"Escrito {destino.name}")
