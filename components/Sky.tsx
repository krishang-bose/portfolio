const { sin, floor } = Math;

function ridge(layer: number) {
	let path = "M0 180";
	for (let x = 0; x <= 360; x++) {
		const v = x + layer * 76;
		const y =
			149 +
			layer * 12 +
			10 * sin(v * 0.051) +
			3 * sin(v * 0.18) +
			1.4 * sin(v * 0.44) +
			0.6 * sin(v * 2);
		path += `V${floor(y)}h1`;
	}
	return path + "V180Z";
}

export default function Sky() {
	return (
		<>
			<div className="skyscape" aria-hidden>
				<svg
					className="day clouds"
					viewBox="0 0 360 180"
					preserveAspectRatio="xMidYMid slice"
					shapeRendering="crispEdges"
				>
					{[
						[8, 55],
						[53, 19],
						[162, 46],
						[188, 124],
						[302, 106],
						[330, 36],
						[84, 135],
						[276, 158],
						[6, 160],
					].map(([x, y], i) => (
						<path
							key={x}
							transform={`translate(${x} ${y}) scale(${i % 2 ? 0.68 : 1})`}
							d="M0 9h2V6h5V3h3V1h7v2h3v3h5v2h3v3H0z"
						/>
					))}
					{[
						[29, 37],
						[35, 34],
						[150, 26],
						[176, 53],
						[306, 91],
						[314, 88],
						[332, 130],
						[89, 124],
					].map(([x, y]) => (
						<path
							key={x}
							transform={`translate(${x} ${y})`}
							d="M0 0h2v1h2v1h1V1h2V0h2v1H7v1H5v1H4V2H2V1H0z"
						/>
					))}
				</svg>
				<svg className="night stars" viewBox="0 0 360 180" preserveAspectRatio="xMidYMid slice">
					{Array.from({ length: 120 }, (_, i) => {
						const x = floor(180 + 179 * sin(i * 12.34)),
							y = floor(92 + 89 * sin(i * 63.17));
						const r = i % 5 === 0 ? 0.65 : 0.32;
						return <rect key={i} x={x} y={y} width={r} height={r} opacity={0.3 + (i % 6) * 0.1} />;
					})}
					{[
						[14, 41],
						[124, 22],
						[155, 121],
						[176, 20],
						[276, 110],
						[186, 130],
						[311, 87],
						[338, 51],
						[331, 122],
					].map(([x, y]) => (
						<path
							key={x}
							transform={`translate(${x} ${y})`}
							d="M0 -3h1v2h1v1h2v1H2v1H1v2H0V2h-1V1h-2V0h2v-1h1z"
						/>
					))}
				</svg>
			</div>
			<div className="sky" aria-hidden>
				<svg
					className="range"
					viewBox="0 0 360 180"
					preserveAspectRatio="none"
					shapeRendering="crispEdges"
				>
					{[0, 1, 2].map((i) => (
						<path key={i} d={ridge(i)} opacity={0.07 + i * 0.032} />
					))}
					<path
						opacity=".34"
						d={Array.from({ length: 104 }, (_, i) => {
							const x = i * 3.55;
							const height = floor(6 + 5 * Math.cos(x * 0.052) + 6 * sin(i * 34) ** 2);
							return `M${floor(x)} ${180 - height}h1v3h1v2h1v3h1v${height}h-7v-${height}h1v-3h1v-2h1z`;
						}).join("")}
					/>
				</svg>
			</div>
		</>
	);
}
