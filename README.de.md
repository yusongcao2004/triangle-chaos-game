# Triangle chaos game

[English](README.md) · [简体中文](README.zh-CN.md) · Deutsch

Ich starte mit einem zufälligen Punkt innerhalb eines Dreiecks, wähle zufällig eine seiner drei Ecken und zeichne den Mittelpunkt zwischen beiden. Von jedem neuen Punkt aus wiederhole ich denselben Schritt. Nach genügend Schritten erscheint ein Muster aus dreieckigen Lücken.

## Offline öffnen

Ich öffne `triangle-midpoint.html` in einem Browser mit aktiviertem JavaScript. Zeichencode und Styles stecken in dieser Datei, daher kann ich die Seite offline nutzen.

## Ausprobieren

1. **Plotted points** auf **0** stellen. Übrig bleiben nur der Umriss und seine drei beschrifteten Ecken. Die Eckmarkierungen zählen nicht als gezeichnete Punkte.
2. Auf **1** stellen, um einen einzelnen zufälligen Startpunkt zu sehen.
3. Auf **10000** stellen. Das ergibt einen Startpunkt und 9999 Mittelpunktschritte. Auf eine große dreieckige Lücke in der Mitte und kleinere Lücken in jeder Ecke achten.

Ein halber Schritt auf eine Ecke zu bildet das ganze Dreieck auf eine Kopie halber Größe in dieser Ecke ab. Die drei Kopien lassen die Mitte frei. Wendet man dieselbe Regel noch einmal an, bleibt in jeder Kopie eine kleinere Lücke in der Mitte. Der Startpunkt und die ersten paar Schritte können in diesen Lücken liegen.

Jedes Mal, wenn ich den Schieberegler bewege, löscht die Seite die alten Punkte und zeichnet die gewählte Anzahl neu.

## Die Seite testen

Für den optionalen Test nutze ich Node.js und npm. Im Projektverzeichnis führe ich aus

```sh
npm install
npm test
```

Der erste Befehl installiert die Testabhängigkeit `linkedom`. Sobald sie installiert ist, kann ich den Test offline ausführen. Er prüft die Punktanzahlen, Beschriftungen und Mittelpunktkoordinaten für eine bekannte Folge von Eckenwahlen.
