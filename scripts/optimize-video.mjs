// Reencoda um vídeo para WebM/VP9 sem áudio, mantendo resolução e fps.
// Uso: npm run video:optimize -- <entrada> [--crf 48] [--out <saida.webm>]
// CRF maior = arquivo menor (48 é imperceptível em fundos; 54 já suaviza texturas finas).
import { spawnSync } from "node:child_process";
import { existsSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, parse } from "node:path";

const args = process.argv.slice(2);
const flag = (name) => {
	const i = args.indexOf(name);
	return i === -1 ? undefined : args.splice(i, 2)[1];
};
const crf = flag("--crf") ?? "48";
const outArg = flag("--out");
const input = args[0];

if (!input || !existsSync(input)) {
	console.error("Uso: npm run video:optimize -- <entrada> [--crf 48] [--out <saida.webm>]");
	process.exit(1);
}

const { dir, name } = parse(input);
const output = outArg ?? join(dir, `${name}.optimized.webm`);
const passlog = join(tmpdir(), `vp9-pass-${process.pid}`);
const common = ["-hide_banner", "-v", "error", "-stats", "-y", "-i", input, "-an", "-c:v", "libvpx-vp9", "-crf", crf, "-b:v", "0", "-row-mt", "1", "-deadline", "good", "-cpu-used", "2", "-passlogfile", passlog];

const run = (extra) => {
	const { status, error } = spawnSync("ffmpeg", [...common, ...extra], { stdio: "inherit" });
	if (error || status !== 0) {
		console.error(error?.code === "ENOENT" ? "ffmpeg não encontrado no PATH." : "ffmpeg falhou.");
		process.exit(1);
	}
};

try {
	run(["-pass", "1", "-f", "null", process.platform === "win32" ? "NUL" : "/dev/null"]);
	run(["-pass", "2", output]);
} finally {
	rmSync(`${passlog}-0.log`, { force: true });
}

const mb = (file) => (statSync(file).size / 1024 / 1024).toFixed(2);
console.log(`\n${input}: ${mb(input)} MB → ${output}: ${mb(output)} MB (crf ${crf}, sem áudio)`);
