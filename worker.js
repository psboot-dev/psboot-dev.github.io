// psboot.dev: site/'s pages, but a client that asks for no HTML (curl, the PS5's payload manager) gets a platform's files
// from platforms.psboot.dev: the one it came for at psboot.dev/<platform>, all of them at <platform>.psboot.dev/. Passed
// through and not redirected, so that `curl psboot.dev/asahi | sh` needs no -L; over http too.
const FILES = { asahi: "install.sh", ps5: "payloads.json" };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const sub = url.hostname.split(".")[0];
    const platform = [sub, url.pathname.replace(/^\/|\/$/g, "")].find((p) => Object.hasOwn(FILES, p));
    const html = request.headers.get("accept")?.includes("text/html");
    if (!platform || (html && platform !== sub)) return env.ASSETS.fetch(request);
    if (html) return Response.redirect(`https://psboot.dev/${platform}`, 302);
    const path = platform === sub && url.pathname !== "/" ? url.pathname : `/${FILES[platform]}`;
    return fetch(new Request(`https://platforms.psboot.dev/${platform}${path}`, request));
  },
};
