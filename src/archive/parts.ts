import { Graphics, Text } from "pixi.js";
import { colors, fonts } from "./theme.ts";

// Panel metálico: relleno, brillo arriba y sombra abajo
export function panel(g: Graphics, x: number, y: number, w: number, h: number, fill: number): void {
  g.roundRect(x, y, w, h, 4).fill(fill).stroke({ width: 1, color: colors.edgeLight });
  g.rect(x + 4, y + 1, w - 8, 1).fill({ color: colors.text, alpha: 0.08 });
  g.rect(x + 4, y + h - 2, w - 8, 1).fill({ color: colors.edgeDark, alpha: 0.8 });
}

export function screw(g: Graphics, x: number, y: number): void {
  g.circle(x, y, 3.5).fill(colors.metal).stroke({ width: 1, color: colors.edgeDark });
  g.moveTo(x - 2, y + 2).lineTo(x + 2, y - 2).stroke({ width: 1, color: colors.edgeDark });
}

export function label(
  content: string,
  size: number,
  fill: number,
  family: "sans" | "mono" = "mono",
): Text {
  return new Text({
    text: content,
    style: {
      fontFamily: fonts[family],
      fontSize: size,
      fontWeight: family === "sans" ? "600" : "500",
      fill,
      letterSpacing: family === "mono" ? 0.6 : 0,
    },
  });
}