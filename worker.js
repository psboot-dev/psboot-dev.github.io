// psboot.dev: site/'s pages, but /asahi and /ps5 give a client that asks for no HTML (curl, the PS5's payload manager)
// the file it came for, so that `curl https://psboot.dev/asahi | sh` needs no -L.
const FILES = {
  "/asahi": "https://platforms.psboot.dev/asahi/install.sh",
  "/ps5": "https://platforms.psboot.dev/ps5/payloads.json",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "");
    const file = FILES[path];
    if (!file || request.headers.get("accept")?.includes("text/html")) return env.ASSETS.fetch(request);
    if (url.protocol === "http:") {
      // Never the script itself in the clear; what a shell that was piped this says.
      const location = `https://${url.host}${path}`;
      return new Response(`echo "Use ${location}" >&2; exit 1\n`, { status: 301, headers: { location } });
    }
    return fetch(file, { method: request.method });
  },
};
