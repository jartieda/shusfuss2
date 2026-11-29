import { describe, expect, it } from 'vitest';
import {
  createInitialMeasurements,
  createPatternShape,
  patternOptions,
} from './patterns';

function expectQuadraticControlBetweenEndpoints(path: string) {
  const number = '(-?(?:\\d+(?:\\.\\d*)?|\\.\\d+))';
  const match = path.match(
    new RegExp(`^M\\s*${number}\\s+${number}\\s+Q\\s*${number}\\s+${number}\\s+${number}\\s+${number}\\s*$`),
  );
  expect(match).not.toBeNull();
  const [startX, startY, controlX, controlY, endX, endY] = match!.slice(1).map(Number);

  expect(controlX).toBeGreaterThanOrEqual(Math.min(startX, endX));
  expect(controlX).toBeLessThanOrEqual(Math.max(startX, endX));
  expect(controlY).toBeGreaterThanOrEqual(Math.min(startY, endY));
  expect(controlY).toBeLessThanOrEqual(Math.max(startY, endY));
}

type Point = { x: number; y: number };
type Curve = {
  start: Point;
  controls: Point[];
  end: Point;
};

function getCurves(path: string): Curve[] {
  const tokens = path.match(/[MLCQZ]|-?(?:\d+(?:\.\d*)?|\.\d+)/g) ?? [];
  const curves: Curve[] = [];
  let index = 0;
  let command = '';
  let current: Point = { x: 0, y: 0 };
  let subpathStart: Point = current;

  while (index < tokens.length) {
    if (/^[MLCQZ]$/.test(tokens[index])) {
      command = tokens[index++];
    }
    if (command === 'Z') {
      current = subpathStart;
      command = '';
      continue;
    }

    const valueCount = command === 'M' || command === 'L' ? 2 : command === 'Q' ? 4 : command === 'C' ? 6 : 0;
    if (!valueCount || index + valueCount > tokens.length) break;
    const values = tokens.slice(index, index + valueCount).map(Number);
    index += valueCount;
    const end = command === 'C'
      ? { x: values[4], y: values[5] }
      : command === 'Q'
        ? { x: values[2], y: values[3] }
        : { x: values[0], y: values[1] };

    if (command === 'M') {
      subpathStart = end;
    } else if (command === 'Q') {
      curves.push({ start: current, controls: [{ x: values[0], y: values[1] }], end });
    } else if (command === 'C') {
      curves.push({
        start: current,
        controls: [{ x: values[0], y: values[1] }, { x: values[2], y: values[3] }],
        end,
      });
    }

    current = end;
    if (command === 'M') command = 'L';
  }

  return curves;
}

function expectCurveControlsToProgress(curve: Curve, axis: keyof Point) {
  const values = [curve.start[axis], ...curve.controls.map((point) => point[axis]), curve.end[axis]];
  const direction = Math.sign(curve.end[axis] - curve.start[axis]);
  expect(direction).not.toBe(0);
  for (let index = 1; index < values.length; index += 1) {
    expect(direction * (values[index] - values[index - 1])).toBeGreaterThanOrEqual(0);
  }
}

describe('createPatternShape', () => {
  it('creates valid shapes for every catalog item using its default measurements', () => {
    const defaults = createInitialMeasurements();

    for (const option of patternOptions) {
      const shape = createPatternShape(option.id, defaults[option.id]);

      expect(shape.width, option.id).toBeGreaterThan(0);
      expect(shape.height, option.id).toBeGreaterThan(0);
      expect(shape.paths.some((path) => path.kind === 'outline'), option.id).toBe(true);
      expect(shape.labels.length, option.id).toBeGreaterThan(0);
      for (const path of shape.paths) {
        const coordinates = path.d.match(/-?(?:\d+\.?\d*|\.\d+)/g)?.map(Number) ?? [];
        expect(coordinates.length % 2, `${option.id}: coordinate pairs`).toBe(0);
        for (let index = 0; index < coordinates.length; index += 2) {
          expect(coordinates[index], `${option.id}: x coordinate`).toBeGreaterThanOrEqual(0);
          expect(coordinates[index], `${option.id}: x coordinate`).toBeLessThanOrEqual(shape.width);
          expect(coordinates[index + 1], `${option.id}: y coordinate`).toBeGreaterThanOrEqual(0);
          expect(coordinates[index + 1], `${option.id}: y coordinate`).toBeLessThanOrEqual(shape.height);
        }
      }
    }
  });

  it('keeps every pattern within its canvas at measurement limits', () => {
    for (const option of patternOptions) {
      for (const limit of ['min', 'max'] as const) {
        const measures = Object.fromEntries(
          option.measures.map((measure) => [measure.id, measure[limit]]),
        );
        const shape = createPatternShape(option.id, measures);

        for (const path of shape.paths) {
          const coordinates = path.d.match(/-?(?:\d+\.?\d*|\.\d+)/g)?.map(Number) ?? [];
          for (let index = 0; index < coordinates.length; index += 2) {
            expect(coordinates[index], `${option.id} ${limit}: x`).toBeGreaterThanOrEqual(0);
            expect(coordinates[index], `${option.id} ${limit}: x`).toBeLessThanOrEqual(shape.width);
            expect(coordinates[index + 1], `${option.id} ${limit}: y`).toBeGreaterThanOrEqual(0);
            expect(coordinates[index + 1], `${option.id} ${limit}: y`).toBeLessThanOrEqual(shape.height);
          }
        }
        for (const label of shape.labels) {
          expect(label.x, `${option.id} ${limit}: label x`).toBeGreaterThanOrEqual(0);
          expect(label.x, `${option.id} ${limit}: label x`).toBeLessThanOrEqual(shape.width);
          expect(label.y, `${option.id} ${limit}: label y`).toBeGreaterThanOrEqual(0);
          expect(label.y, `${option.id} ${limit}: label y`).toBeLessThanOrEqual(shape.height);
        }
      }
    }
  });

  it('keeps the tulip sleeve pieces separate in the preview', () => {
    const shape = createPatternShape('tulip-sleeve', createInitialMeasurements()['tulip-sleeve']);
    const outlines = shape.paths.filter((path) => path.kind === 'outline');
    const xCoordinates = outlines.map((path) =>
      (path.d.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number).filter((_, index) => index % 2 === 0),
    );

    expect(outlines).toHaveLength(2);
    expect(Math.max(...xCoordinates[0])).toBeLessThan(Math.min(...xCoordinates[1]));
    expect(shape.labels).toHaveLength(2);
  });

  it('keeps drafted side and crotch curves from reversing between their endpoints', () => {
    for (const kind of ['split-back', 'dartless-front'] as const) {
      const option = patternOptions.find((entry) => entry.id === kind)!;
      for (const limit of ['min', 'max'] as const) {
        const measures = Object.fromEntries(
          option.measures.map((measure) => [measure.id, measure[limit]]),
        );
        const shape = createPatternShape(kind, measures);
        const seam = shape.paths.find(
          (path) =>
            path.kind === 'detail' &&
            (path.d.match(/\bQ\b/g)?.length ?? 0) === 1,
        );

        expect(seam, `${kind} ${limit}: curved seam`).toBeDefined();
        expectQuadraticControlBetweenEndpoints(seam!.d);
      }
    }

    for (const kind of ['classic-trousers', 'jeans'] as const) {
      const option = patternOptions.find((entry) => entry.id === kind)!;
      for (const limit of ['min', 'max'] as const) {
        const measures = Object.fromEntries(
          option.measures.map((measure) => [measure.id, measure[limit]]),
        );
        const shape = createPatternShape(kind, measures);
        for (const path of shape.paths.filter((entry) => entry.kind === 'outline')) {
          const curves = getCurves(path.d);
          expectCurveControlsToProgress(curves[5], 'x');
          expectCurveControlsToProgress(curves[5], 'y');
          expectCurveControlsToProgress(curves[6], 'x');
          expectCurveControlsToProgress(curves[6], 'y');
          expect(curves[5].controls[1].x).toBe(curves[5].end.x);
          expect(curves[6].controls[0].x).toBe(curves[6].start.x);
          expect(curves[6].controls[1].x).toBe(curves[6].end.x);
        }
      }
    }
  });

  it('keeps bodice side curves monotonic and tulip petals free of x-axis reversals', () => {
    for (const limit of ['min', 'max'] as const) {
      const bodiceOption = patternOptions.find((entry) => entry.id === 'plain-waist')!;
      const bodiceMeasures = Object.fromEntries(
        bodiceOption.measures.map((measure) => [measure.id, measure[limit]]),
      );
      const bodice = createPatternShape('plain-waist', bodiceMeasures);
      const bodiceCurves = getCurves(bodice.paths[0].d);
      expectCurveControlsToProgress(bodiceCurves[2], 'y');

      const sleeveOption = patternOptions.find((entry) => entry.id === 'tulip-sleeve')!;
      const sleeveMeasures = Object.fromEntries(
        sleeveOption.measures.map((measure) => [measure.id, measure[limit]]),
      );
      const sleeve = createPatternShape('tulip-sleeve', sleeveMeasures);
      for (const outline of sleeve.paths.filter((path) => path.kind === 'outline')) {
        const curves = getCurves(outline.d);
        for (const curve of curves) {
          expectCurveControlsToProgress(curve, 'x');
        }
        expect(curves[3].controls[0].y).toBeGreaterThan(curves[3].start.y);
      }
    }
  });

  it('keeps mermaid flare curves tangent at the knee in both panels', () => {
    for (const limit of ['min', 'max'] as const) {
      const option = patternOptions.find((entry) => entry.id === 'mermaid-skirt')!;
      const measures = Object.fromEntries(
        option.measures.map((measure) => [measure.id, measure[limit]]),
      );
      const shape = createPatternShape('mermaid-skirt', measures);

      for (const outline of shape.paths.filter((path) => path.kind === 'outline')) {
        const curves = getCurves(outline.d);
        expect(curves[2].controls[1].x).toBe(curves[2].end.x);
        expect(curves[3].controls[0].x).toBe(curves[3].start.x);
        expect(curves[5].controls[0].x).toBe(curves[5].end.x);
        expect(curves[6].controls[0].x).toBe(curves[6].start.x);
      }
    }
  });

  it('creates three vest pieces with coordinates inside the drawing area', () => {
    const shape = createPatternShape('vest', {
      chest: 96,
      backLength: 44,
      backWidth: 44,
    });

    expect(shape.paths.filter((path) => path.kind === 'outline')).toHaveLength(3);
    expect(shape.width).toBeGreaterThan(0);
    expect(shape.height).toBeGreaterThan(0);
    expect(shape.labels).toHaveLength(2);
    for (const path of shape.paths) {
      const coordinates = path.d.match(/-?(?:\d+\.?\d*|\.\d+)/g)?.map(Number) ?? [];
      for (let index = 0; index < coordinates.length; index += 2) {
        expect(coordinates[index]).toBeGreaterThanOrEqual(0);
        expect(coordinates[index]).toBeLessThanOrEqual(shape.width);
        expect(coordinates[index + 1]).toBeGreaterThanOrEqual(0);
        expect(coordinates[index + 1]).toBeLessThanOrEqual(shape.height);
      }
    }
  });

  it('gives both vest fronts a V neckline and shaped armhole', () => {
    const shape = createPatternShape('vest', {
      chest: 96,
      backLength: 44,
      backWidth: 44,
    });
    const outlines = shape.paths.filter((path) => path.kind === 'outline');
    const frontOutlines = outlines.slice(1);

    expect(frontOutlines).toHaveLength(2);
    for (const front of frontOutlines) {
      const points = front.d.match(/^M\s*(-?(?:\d+\.?\d*|\.\d+))\s+(-?(?:\d+\.?\d*|\.\d+))\s+L\s*(-?(?:\d+\.?\d*|\.\d+))\s+(-?(?:\d+\.?\d*|\.\d+))/);
      expect(points).not.toBeNull();
      const [, necklineX, necklineY, shoulderX, shoulderY] = points!.map(Number);
      expect(shoulderX).toBeGreaterThan(necklineX);
      expect(shoulderY).toBeLessThan(necklineY);
      expect(front.d).toContain(' C ');
    }
  });

  it('changes the top pattern dimensions when measurements change', () => {
    const base = createPatternShape('top', {
      bust: 90,
      waist: 70,
      hip: 94,
      backLength: 25,
      frontLength: 40,
      shoulderWidth: 38,
    });
    const larger = createPatternShape('top', {
      bust: 120,
      waist: 100,
      hip: 125,
      backLength: 35,
      frontLength: 50,
      shoulderWidth: 45,
    });

    expect(larger.width).toBeGreaterThan(base.width);
    expect(larger.height).toBeGreaterThan(base.height);
    expect(larger.paths).toHaveLength(base.paths.length);
  });

  it('changes the number of skirt gores when the selected count changes', () => {
    const defaults = createInitialMeasurements()['gored-skirt'];
    const fiveGores = createPatternShape('gored-skirt', { ...defaults, goreCount: 5 });
    const nineGores = createPatternShape('gored-skirt', { ...defaults, goreCount: 9 });

    expect(nineGores.paths.filter((path) => path.kind === 'outline')).toHaveLength(9);
    expect(fiveGores.paths.filter((path) => path.kind === 'outline')).toHaveLength(5);
    expect(nineGores.width).toBeGreaterThan(fiveGores.width);
  });
});
