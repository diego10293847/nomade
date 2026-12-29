"""Gerador oficial de QR Code de alta precisão da Nomade (PNG 1000x1000 + SVG vetorial).

Uso:
  python gerar_qrcode.py
  python gerar_qrcode.py --url "https://diego10293847.github.io/nomade/"
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

DEFAULT_URL = "https://diego10293847.github.io/nomade/"
SCRIPT_DIR = Path(__file__).resolve().parent


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

    parser = argparse.ArgumentParser(
        description="Gera qrcode_nomade.png (1000x1000px) e qrcode_nomade.svg (vetorial)."
    )
    parser.add_argument(
        "--url",
        default=DEFAULT_URL,
        help=f"URL de destino do QR Code (padrão: {DEFAULT_URL})",
    )
    args = parser.parse_args()

    try:
        import qrcode
        import qrcode.image.svg
        from PIL import Image
    except ImportError as exc:
        print(
            "Dependência ausente para gerar o QR Code.\n"
            "Instale executando:\n"
            "  pip install \"qrcode[pil]\"\n"
            f"Detalhe: {exc}",
            file=sys.stderr,
        )
        return 1

    url = args.url.strip()

    # 1. PNG de alta resolução (exatos 1000x1000px, ERROR_CORRECT_H)
    qr_png = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=20,
        border=4,
    )
    qr_png.add_data(url)
    qr_png.make(fit=True)
    img = qr_png.make_image(fill_color="#07090F", back_color="#FFFFFF").convert("RGB")
    img_1000 = img.resize((1000, 1000), Image.Resampling.NEAREST)
    png_path = SCRIPT_DIR / "qrcode_nomade.png"
    img_1000.save(png_path, format="PNG", optimize=True)

    # 2. SVG vetorial puro (ideal para Canva e impressão em qualquer tamanho)
    qr_svg = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=10,
        border=4,
        image_factory=qrcode.image.svg.SvgPathImage,
    )
    qr_svg.add_data(url)
    qr_svg.make(fit=True)
    svg_img = qr_svg.make_image()
    svg_path = SCRIPT_DIR / "qrcode_nomade.svg"
    svg_img.save(str(svg_path))

    print(f"[OK] URL codificada: {url}")
    print(f"[OK] PNG gerado ({img_1000.size[0]}x{img_1000.size[1]}px): {png_path}")
    print(f"[OK] SVG vetorial gerado: {svg_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
