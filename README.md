# Triangle chaos game

English · [简体中文](README.zh-CN.md) · [Deutsch](README.de.md)

I start with a random point inside a triangle, pick one of its three vertices at random, and plot the midpoint between them. I repeat the same step from each new point. After enough steps, a pattern of triangular gaps appears.

## Open it offline

I open `triangle-midpoint.html` in a browser with JavaScript enabled. The drawing code and styles are in that file, so I can use the page offline.

## Try it

1. Set **Plotted points** to **0**. Only the outline and its three labelled vertices remain. The vertex markers do not count as plotted points.
2. Set it to **1** to see a single random starting point.
3. Set it to **10000**. That gives you one starting point and 9999 midpoint steps. Look for a large triangular gap in the middle and smaller gaps inside each corner.

Moving halfway toward a vertex maps the whole triangle into a half-size copy at that corner. The three copies leave the middle open. Applying the same rule again leaves a smaller middle gap in each copy. The starting point and the first few steps can appear in those gaps.

Each time I change the slider, the page clears the old dots and draws the selected number from scratch.

## Test the page

For the optional test, I use Node.js and npm. From the project directory I run

```sh
npm install
npm test
```

The first command installs the test dependency, `linkedom`. Once it is installed, I can run the test offline. It checks the point counts, labels and midpoint coordinates for a known sequence of vertex choices.
