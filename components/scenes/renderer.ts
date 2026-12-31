import * as T from "three";
import { build, type SceneName } from "./models";

function createRenderer() {
	const canvas = document.createElement("canvas");
	const context = canvas.getContext("webgl2", { alpha: true });
	if (!context) return;
	const gl = new T.WebGLRenderer({ canvas, context, alpha: true });
	gl.setSize(560, 440, false);
	const target = new T.WebGLRenderTarget(560, 440, { depthTexture: new T.DepthTexture(560, 440) });
	const pass = new T.Mesh(
		new T.PlaneGeometry(2, 2),
		new T.ShaderMaterial({
			uniforms: {
				bounds: { value: new T.Vector2() },
				image: { value: target.texture },
				depthMap: { value: target.depthTexture },
			},
			vertexShader: `void main(){ gl_Position=vec4(position.xy,0.,1.); }`,
			fragmentShader: `
		uniform vec2 bounds;
		uniform sampler2D image, depthMap;
		void main(){
			ivec2 p=ivec2(gl_FragCoord.xy);
			if(any(equal(p,ivec2(0))) || any(equal(p,ivec2(bounds)-1))) discard;
			float z=texelFetch(depthMap,p,0).r;
			float edge=0.;
			for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++){
				float d=texelFetch(depthMap,p+ivec2(i,j),0).r;
				edge=max(edge,z-d);
			}
			if(z>=1. && edge<.01) discard;
			float shade=sqrt(texelFetch(image,p,0).r);
			float pattern=mod(float(p.x+p.y),2.)*.5+mod(float(p.y),2.)*.25;
			float tone=floor(shade*5.0+pattern)/5.;
			if(edge>.009) tone=.045;
			gl_FragColor=vec4(vec3(clamp(tone,.054,1.)),1.);
		}`,
		}),
	);
	return { gl, target, pass };
}

let shared: ReturnType<typeof createRenderer> | undefined;
let users = 0;

export function mount(canvas: HTMLCanvasElement, name: SceneName) {
	const ctx = canvas.getContext("2d")!;
	if (!ctx || !window.WebGL2RenderingContext) return;
	shared ??= createRenderer();
	if (!shared) return;
	const { gl, target, pass } = shared;
	users++;
	const sceneParts = build(name);
	const { model, pose } = sceneParts;
	const scene = new T.Scene();
	const sun = new T.DirectionalLight(0xffffff, 3.3);
	sun.position.set(-5, 8, 6);
	scene.add(model, sun, new T.AmbientLight(0xffffff, 0.8));
	const hero = name === "terminal";
	const size = hero ? 6.6 : 4.05;
	const halfHeight = hero ? (size * 440) / 560 : size;
	const camera = new T.OrthographicCamera(-size, size, halfHeight, -halfHeight, 0.1, 50);
	camera.position.set(0, 6, 20);
	camera.lookAt(0, 0, 0);
	const motion = matchMedia("(prefers-reduced-motion: reduce)");
	let frame = 0;
	let visible = false;

	function draw() {
		frame = 0;
		if (!visible) return;
		const rect = canvas.parentElement!.getBoundingClientRect();
		const raw = hero
			? window.scrollY / Math.min(rect.height * 0.4, innerHeight * 0.42)
			: (innerHeight - rect.top) / (innerHeight + rect.height);
		const t = motion.matches ? (hero ? 0 : 0.5) : T.MathUtils.smoothstep(raw, 0, 1);
		pose(t);
		if (hero) {
			model.position.y = 0.36 - 0.18 * t;
			canvas.style.transform = `translateY(${t * 25}%)`;
		} else model.position.y = 0.25 - 0.5 * t;
		const { width, height } = canvas;
		target.viewport.set(0, 0, width, height);
		gl.setViewport(0, 0, width, height);
		pass.material.uniforms.bounds.value.set(width, height);
		gl.setRenderTarget(target);
		gl.render(scene, camera);
		gl.setRenderTarget(null);
		gl.render(pass, camera);
		ctx.clearRect(0, 0, width, height);
		ctx.drawImage(gl.domElement, 0, 440 - height, width, height, 0, 0, width, height);
		canvas.style.backgroundImage = "none";
		if (hero && !canvas.dataset.ready) canvas.dataset.ready = "true";
	}
	function update() {
		if (visible && !frame) frame = requestAnimationFrame(draw);
	}
	const detachKeys = sceneParts.caps ? bindKeys(sceneParts.caps) : undefined;
	function bindKeys(caps: NonNullable<typeof sceneParts.caps>) {
		const ray = new T.Raycaster();
		const meshes = Array.from(caps.values());
		const timers = new Map<T.Mesh, number>();
		function press(cap?: (typeof meshes)[number]) {
			if (!cap || !visible || motion.matches || document.querySelector("dialog[open]")) return;
			clearTimeout(timers.get(cap));
			cap.position.y = -0.14;
			cap.material.color.setHex(0x444444);
			update();
			timers.set(
				cap,
				window.setTimeout(() => {
					cap.position.y = 0;
					cap.material.color.setHex(0xffffff);
					timers.delete(cap);
					update();
				}, 165),
			);
		}
		function type(event: KeyboardEvent) {
			if (event.ctrlKey || event.altKey || event.metaKey || event.isComposing || event.repeat) return;
			if (
				event.target instanceof HTMLElement &&
				event.target.closest("input,textarea,[contenteditable]")
			)
				return;
			press(caps.get(event.code));
		}
		function tap(event: PointerEvent) {
			const rect = canvas.getBoundingClientRect();
			ray.setFromCamera(
				new T.Vector2(
					(2 * (event.clientX - rect.left)) / rect.width - 1,
					1 - (2 * (event.clientY - rect.top)) / rect.height,
				),
				camera,
			);
			press(ray.intersectObjects<(typeof meshes)[number]>(meshes, false)[0]?.object);
		}
		window.addEventListener("keydown", type);
		canvas.addEventListener("pointerdown", tap);
		return () => {
			window.removeEventListener("keydown", type);
			canvas.removeEventListener("pointerdown", tap);
			timers.forEach((id) => clearTimeout(id));
		};
	}
	const observer = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		update();
	});
	observer.observe(canvas);
	window.addEventListener("resize", update);
	window.addEventListener("scroll", update, { passive: true });
	motion.addEventListener("change", update);
	return () => {
		detachKeys?.();
		cancelAnimationFrame(frame);
		observer.disconnect();
		window.removeEventListener("resize", update);
		window.removeEventListener("scroll", update);
		motion.removeEventListener("change", update);
		model.traverse((obj) => {
			if (obj instanceof T.Mesh) {
				obj.geometry.dispose();
				obj.material.dispose();
			}
		});
		if (--users === 0) {
			target.dispose();
			pass.geometry.dispose();
			pass.material.dispose();
			gl.dispose();
			shared = undefined;
		}
	};
}
