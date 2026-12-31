import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export type SceneName = "terminal" | "mail" | "pot" | "quantum";
const white = 0xffffff,
	ink = 0x171717,
	steel = 0x888888;
const { sin, cos, PI } = Math;

// Bake each rigid part into one draw call.
function part() {
	const pieces: T.BufferGeometry[] = [];
	function add(shape: T.BufferGeometry, x: number, y: number, z: number, shade: number) {
		const g = shape.index ? shape.toNonIndexed() : shape;
		g.deleteAttribute("uv");
		const colors = new Float32Array(g.getAttribute("position").count * 3);
		const color = new T.Color(shade);
		for (let i = 0; i < colors.length; i += 3) color.toArray(colors, i);
		g.setAttribute("color", new T.BufferAttribute(colors, 3));
		pieces.push(g);
		return g.translate(x, y, z);
	}
	function box(
		x: number,
		y: number,
		z: number,
		w: number,
		h: number,
		d: number,
		c = white,
		r = 0,
		angle = 0,
	) {
		const shape = r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d);
		add(shape.rotateZ(angle), x, y, z, c);
	}
	function ball(x: number, y: number, z: number, r: number, c = white) {
		add(new T.SphereGeometry(r, 12, 8), x, y, z, c);
	}
	function drum(x: number, y: number, z: number, r: number, h: number, c = white, base = r) {
		add(new T.CylinderGeometry(r, base, h, 32), x, y, z, c);
	}
	return {
		add,
		box,
		ball,
		drum,
		finish: () => new T.Mesh(mergeGeometries(pieces), new T.MeshLambertMaterial({ vertexColors: true })),
	};
}

const pearl = 0xe5e5e5,
	graphite = 0x464646;

function terminal() {
	const { box, add, finish } = part();
	box(0, 0.54, -0.45, 5.15, 4.55, 3.53, pearl, 0.48);
	box(0, 0.54, 1.05, 5.26, 4.7, 0.48, graphite, 0.23);
	box(0, 0.54, 1.33, 5.4, 4.84, 0.54, white, 0.25);
	box(0, 0.9, 1.55, 4.73, 3.35, 0.34, steel, 0.29);
	box(0, 0.9, 1.65, 4.55, 3.18, 0.38, ink, 0.3);
	box(0, 0.9, 1.71, 4.3, 2.96, 0.32, 0x090909, 0.24);
	for (const s of [-1, 1]) {
		for (let i = 0; i < 8; i++) {
			box(s * 2.58, -0.89, -1.46 + i * 0.275, 0.055, 0.72, 0.124, graphite, 0.02);
		}
		for (let i = 0; i < 3; i++) box(s * 2.57, 1.56 + i * 0.22, -0.59, 0.08, 0.095, 1.68, graphite);
	}
	for (let i = 0; i < 11; i++) box(-1.66 + i * 0.332, 2.815, -1, 0.15, 0.055, 1.1, steel);
	box(0.93, -1.29, 1.62, 2.45, 0.18, 0.07, ink, 0.03);
	box(1.83, -1.51, 1.62, 0.62, 0.13, 0.09, steel);
	box(-1.94, -1.28, 1.62, 0.58, 0.4, 0.11, graphite, 0.05);
	box(-1.94, -1.28, 1.7, 0.27, 0.14, 0.04, white);
	box(-1.35, -1.28, 1.63, 0.18, 0.18, 0.08, ink);
	box(0, -1.98, 0, 4.72, 0.39, 3.2, steel, 0.13);
	box(0, -2.21, 0, 4.8, 0.25, 3.28, white, 0.1);
	const wire = new T.CatmullRomCurve3(
		[
			[-2, -2, 0],
			[-3.2, -2.7, 0.4],
			[-3, -2.94, 2.1],
			[-1.7, -2.65, 2.5],
		].map((v) => new T.Vector3(...v)),
	);
	add(new T.TubeGeometry(wire, 32, 0.09, 8, false), 0, 0, 0, steel);
	const keys = part();
	keys.box(0, 0, 0, 5.5, 0.34, 1.88, white, 0.13);
	keys.box(0, 0.18, 0, 5.14, 0.08, 1.67, graphite);
	const keyboard = keys.finish();
	const caps = new Map<string, T.Mesh<T.BufferGeometry, T.MeshLambertMaterial>>();
	const rows = [
		"Escape Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Backspace",
		"Tab KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight",
		"CapsLock KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote Enter",
		"ShiftLeft KeyZ KeyX KeyC - - Space - - KeyB KeyN KeyM ShiftRight",
	];
	rows.forEach((row, j) =>
		row.split(" ").forEach((code, i) => {
			if (code === "-") return;
			const cap = part();
			const space = code === "Space";
			cap.box(
				0,
				0.3,
				0,
				space ? 1.89 : 0.31,
				0.2,
				0.31,
				space ? pearl : i === 0 || i === 12 ? steel : white,
				0.044,
			);
			if (!space) cap.box(0, 0.41, 0, 0.09, 0.02, 0.075, graphite);
			const mesh = cap.finish();
			mesh.position.set((i - 6) * 0.39, 0, (j - 1.5) * 0.4);
			keyboard.add(mesh);
			caps.set(code, mesh);
		}),
	);
	// Three-qubit GHZ circuit: Hadamard followed by two controlled-X gates.
	for (const y of [1.68, 0.9, 0.12]) box(0, y, 1.89, 3.62, 0.075, 0.03);
	box(-1.04, 1.68, 1.92, 0.72, 0.67, 0.05);
	for (const x of [-1.21, -0.87]) box(x, 1.68, 1.96, 0.105, 0.47, 0.04, ink);
	box(-1.04, 1.68, 1.96, 0.34, 0.105, 0.04, ink);
	for (const [x, y] of [
		[0, 1.68],
		[1.04, 0.9],
	]) {
		box(x, y - 0.5, 1.92, 0.08, 1, 0.035);
		add(new T.CylinderGeometry(0.15, 0.15, 0.05, 20).rotateX(PI / 2), x, y, 1.95, white);
		add(new T.TorusGeometry(0.24, 0.054, 8, 32), x, y - 0.78, 1.94, white);
	}
	const disk = part();
	disk.box(0, 0, 0, 1.42, 1.47, 0.17, graphite, 0.08);
	disk.box(0, -0.3, 0.09, 1.12, 0.72, 0.05, white);
	disk.box(0, 0.45, 0.1, 0.83, 0.58, 0.05, pearl);
	disk.box(0.21, 0.45, 0.13, 0.17, 0.38, 0.04, ink);
	for (let i = 0; i < 3; i++) disk.box(-0.1, -0.16 - i * 0.14, 0.13, 0.74, 0.04, 0.03, steel);
	const floppy = disk.finish();
	const model = finish();
	const glyph = part();
	for (const side of [-1, 1]) {
		for (const half of [-1, 1]) {
			glyph.box(side * 0.6, half * 0.16, 0, 0.48, 0.15, 0.17, white, 0, (-side * half * PI) / 4);
		}
	}
	glyph.box(0, 0, 0, 0.14, 0.98, 0.17, white, 0, -0.32);
	const code = glyph.finish();
	model.add(keyboard, floppy, code);
	return {
		caps,
		model,
		pose(t: number) {
			model.rotation.set(0.025 + t * 0.14, -0.51 + 1.05 * t, -0.085 + 0.14 * t);
			keyboard.position.set(0.04, -2.61 - 0.24 * t, 2.43 + 0.65 * t);
			keyboard.rotation.x = 0.17 + 0.15 * t;
			floppy.position.set(4.28 + 0.6 * t, -0.94 + 1.3 * t, -0.3);
			floppy.rotation.set(0.1, -0.14 - t * 0.7, -0.26 + 0.48 * t);
			const lift = T.MathUtils.smoothstep(t, 0, 0.83);
			code.scale.setScalar(lift);
			code.position.set(-1.24 - 4.32 * lift, 0.05 + 2.72 * lift, 1.95 + sin(PI * lift));
			code.rotation.y = -model.rotation.y;
			code.rotation.z = -model.rotation.z;
		},
	};
}

function mailbox() {
	const { box, ball, add, finish } = part();
	box(0, -1.55, 0, 0.49, 2.76, 0.5, pearl, 0.05);
	box(0, -2.82, 0, 2.36, 0.25, 1.43, steel, 0.08);
	box(0, -2.64, 0, 1.64, 0.18, 1, white, 0.04);
	box(0, -0.44, 0, 2.86, 0.27, 3.65, steel, 0.08);
	box(0, 0.48, 0, 2.7, 1.64, 3.44, white);
	add(new T.CylinderGeometry(1.35, 1.35, 3.44, 48).rotateX(PI / 2), 0, 1.29, 0, white);
	box(0, 0.57, 1.74, 2.42, 1.53, 0.08, ink);
	add(new T.CylinderGeometry(1.21, 1.21, 0.12, 48).rotateX(PI / 2), 0, 1.29, 1.74, ink);
	box(-1.4, 1.59, -0.37, 0.13, 2.7, 0.13, graphite);
	box(-1.4, 2.67, 0.11, 0.18, 0.76, 1.08, white, 0.05);
	ball(-1.41, 0.43, -0.37, 0.22, steel);
	for (let i = 0; i < 3; i++) box(-1.36, 0.2, 0.44 + i * 0.23, 0.08, 0.44, 0.095, steel);
	const envelope = part();
	envelope.box(0, 0, 0, 2.15, 1.38, 0.15, white, 0.045);
	for (const s of [-1, 1]) {
		envelope.box(0.52 * s, 0.29, 0.09, 1.33, 0.064, 0.035, ink, 0, s * 0.65);
		envelope.box(0.68 * s, -0.36, 0.09, 0.96, 0.05, 0.035, steel, 0, -s * 0.64);
	}
	const letter = envelope.finish();
	const model = finish();
	model.add(letter);
	return {
		model,
		pose(t: number) {
			model.rotation.y = 0.48 + 0.35 * t;
			const open = T.MathUtils.smoothstep(t, 0.04, 0.68);
			letter.position.set(0, 0.58 + 0.51 * open, 1.59 + 1.58 * open);
			letter.rotation.set(-0.25 - t * 0.15, 0, 0.12 * t);
		},
	};
}

function kitchen() {
	const { drum, box, finish } = part();
	drum(0, -1.11, 0, 2.1, 2.21, pearl, 1.91);
	drum(0, -2.28, 0, 1.91, 0.19, steel, 1.7);
	drum(0, -0.05, 0, 2.2, 0.18, graphite);
	drum(0, 0.06, 0, 2.16, 0.08, white);
	drum(0, 0.11, 0, 2, 0.045, ink);
	for (const s of [-1, 1]) {
		box(s * 2.42, -0.54, 0, 1.04, 0.31, 0.74, graphite, 0.14);
		box(s * 2.83, -0.54, 0, 0.53, 0.44, 0.84, pearl, 0.15);
	}
	const lidPart = part();
	lidPart.drum(0, 0, 0, 2.23, 0.16, steel);
	lidPart.drum(0, 0.19, 0, 1.81, 0.26, white, 2.21);
	lidPart.drum(0, 0.39, 0, 0.66, 0.17, pearl, 1.81);
	lidPart.drum(0, 0.61, 0, 0.33, 0.32, graphite);
	lidPart.drum(0, 0.81, 0, 0.55, 0.21, steel);
	const lid = lidPart.finish();
	const steam = part();
	for (let i = -1; i <= 1; i++) {
		const curve = Array.from(
			{ length: 24 },
			(_, j) => new T.Vector3(i * 0.7 + 0.14 * sin(j * 0.32 + i), j * 0.063, 0),
		);
		steam.add(new T.TubeGeometry(new T.CatmullRomCurve3(curve), 30, 0.068, 8), 0, 0, 0, pearl);
	}
	const vapor = steam.finish();
	const model = finish();
	model.add(vapor, lid);
	return {
		model,
		pose(t: number) {
			model.rotation.y = -0.58 + 0.92 * t;
			lid.position.y = 0.24 + t * 1.24;
			lid.rotation.z = -0.24 * t;
			vapor.position.y = lid.position.y + 1;
			vapor.scale.y = 0.01 + T.MathUtils.smoothstep(t, 0, 0.42) * (1 - 0.37 * t);
		},
	};
}

function quantum() {
	const { box, drum, finish } = part();
	box(0, -1.95, 0, 3.87, 0.65, 3.87, graphite, 0.21);
	box(0, -1.6, 0, 3.26, 0.14, 3.26, pearl, 0.07);
	drum(0, -1.45, 0, 1.34, 0.19, steel);
	drum(0, -1.32, 0, 1.05, 0.12, ink);
	for (let i = -3; i <= 3; i++)
		for (const s of [-1, 1]) {
			box(i * 0.49, -2.09, s * 2.13, 0.21, 0.2, 0.57);
			box(s * 2.13, -2.09, i * 0.49, 0.57, 0.2, 0.21);
		}

	const model = finish();
	const orbit = part();
	orbit.ball(0, 0, 0, 0.66);
	for (let i = 0; i < 3; i++) {
		const a = (i * PI) / 3;
		orbit.add(
			new T.TorusGeometry(2.22, 0.068, 9, 96).scale(1, 0.38, 1).rotateZ(a).rotateX(0.31),
			0,
			0,
			0,
			white,
		);
		orbit.ball(
			2.22 * cos(a) * (i === 1 ? 1 : -1),
			2.22 * sin(a) * cos(0.31) * (i === 1 ? 1 : -1),
			2.22 * sin(a) * sin(0.31) * (i === 1 ? 1 : -1),
			0.22,
		);
	}
	const rings = orbit.finish();
	model.add(rings);

	return {
		model,
		pose(t: number) {
			model.rotation.y = 0.26 + 0.66 * t;
			const rise = T.MathUtils.smoothstep(t, 0, 0.54);
			rings.position.y = -1.31 + 2.28 * rise;
			rings.scale.setScalar(0.02 + 0.98 * rise);
			rings.rotation.set(0, -0.35 - t * 0.6, t * PI * 0.84);
		},
	};
}

export function build(name: SceneName): {
	model: T.Mesh;
	pose(t: number): void;
	caps?: ReturnType<typeof terminal>["caps"];
} {
	return { terminal, mail: mailbox, pot: kitchen, quantum }[name]();
}
