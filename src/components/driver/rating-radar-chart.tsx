import type { RatingAxis } from "@/lib/driver-ratings";

interface RatingRadarChartProps {
  data: RatingAxis[];
  max?: number;
  size?: number;
}

/**
 * 依存を増やさない純粋なSVGレーダーチャート。
 * data の要素数に応じて n角形のグリッドを描画する（3以上を想定）。
 */
export function RatingRadarChart({
  data,
  max = 5,
  size = 300,
}: RatingRadarChartProps) {
  const n = data.length;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.32;
  // ラベルが左右にはみ出すので viewBox を横に拡張する
  const labelPad = 70;
  const labelPadY = 20;

  // 上（-90°）を起点に時計回り
  const angleOf = (i: number) => -Math.PI / 2 + (2 * Math.PI * i) / n;

  const pointAt = (i: number, ratio: number) => {
    const a = angleOf(i);
    return {
      x: cx + Math.cos(a) * radius * ratio,
      y: cy + Math.sin(a) * radius * ratio,
    };
  };

  const toPolygonPoints = (ratio: number) =>
    Array.from({ length: n }, (_, i) => {
      const p = pointAt(i, ratio);
      return `${p.x.toFixed(2)},${p.y.toFixed(2)}`;
    }).join(" ");

  const gridRatios = [0.2, 0.4, 0.6, 0.8, 1.0];

  const dataPoints = data
    .map((axis, i) => {
      const p = pointAt(i, Math.max(0, Math.min(1, axis.value / max)));
      return `${p.x.toFixed(2)},${p.y.toFixed(2)}`;
    })
    .join(" ");

  return (
    <svg
      viewBox={`${-labelPad} ${-labelPadY} ${size + labelPad * 2} ${size + labelPadY * 2}`}
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      role="img"
      aria-label="ドライバー能力評価レーダーチャート"
      overflow="visible"
    >
      {/* 背景グリッド */}
      {gridRatios.map((ratio) => (
        <polygon
          key={ratio}
          points={toPolygonPoints(ratio)}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={1}
        />
      ))}

      {/* 軸線 */}
      {data.map((_, i) => {
        const p = pointAt(i, 1);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke="#e5e7eb"
            strokeWidth={1}
          />
        );
      })}

      {/* データ領域 */}
      <polygon
        points={dataPoints}
        fill="#0081e8"
        fillOpacity={0.25}
        stroke="#0081e8"
        strokeWidth={2}
      />

      {/* データ点 */}
      {data.map((axis, i) => {
        const p = pointAt(i, Math.max(0, Math.min(1, axis.value / max)));
        return (
          <circle
            key={axis.key}
            cx={p.x}
            cy={p.y}
            r={3.5}
            fill="#0081e8"
            stroke="#ffffff"
            strokeWidth={1.5}
          />
        );
      })}

      {/* ラベル */}
      {data.map((axis, i) => {
        const p = pointAt(i, 1.18);
        // 水平位置で text-anchor を切り替え
        const dx = p.x - cx;
        const anchor =
          Math.abs(dx) < 1 ? "middle" : dx > 0 ? "start" : "end";
        // 長いラベル（5文字以上）は中央付近で2行に折り返す
        const lines =
          axis.label.length >= 6
            ? [axis.label.slice(0, Math.ceil(axis.label.length / 2)), axis.label.slice(Math.ceil(axis.label.length / 2))]
            : [axis.label];
        return (
          <g key={`label-${axis.key}`}>
            <text
              x={p.x}
              y={p.y - (lines.length - 1) * 6}
              textAnchor={anchor}
              dominantBaseline="middle"
              fontSize={12}
              fill="#374151"
              fontWeight={500}
            >
              {lines.map((line, li) => (
                <tspan key={li} x={p.x} dy={li === 0 ? 0 : 13}>
                  {line}
                </tspan>
              ))}
            </text>
            <text
              x={p.x}
              y={p.y + (lines.length - 1) * 6 + 14}
              textAnchor={anchor}
              dominantBaseline="middle"
              fontSize={11}
              fill="#0081e8"
              fontWeight={600}
            >
              {axis.value.toFixed(1)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
