const profile = new URL("../", import.meta.url);
const storageKey = "mycv-admin-server";
const requestedServer = new URL(location.href).searchParams.get("server");

function savedServer() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function parseServer(value) {
  if (!value) return null;
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    return null;
  }

  if (!/^\d+\.\d+\.\d+\.\d+$/.test(url.hostname)) return null;
  const [first, second] = url.hostname.split(".").map(Number);
  if (url.hostname === "127.0.0.1") return { url, space: "loopback" };
  if (first === 10 || (first === 192 && second === 168) || (first === 172 && second >= 16 && second <= 31)) {
    return { url, space: "local" };
  }
  return null;
}

async function permission(space) {
  try {
    const name = space === "loopback" ? "loopback-network" : "local-network";
    return (await navigator.permissions.query({ name })).state;
  } catch {
    return "prompt";
  }
}

const server = parseServer(requestedServer ?? savedServer());
if (!server) {
  location.replace(profile);
} else {
  const connect = document.querySelector("button");
  const status = document.querySelector("[role=status]");
  const permissionState = await permission(server.space);

  async function openAdmin(timeout) {
    connect.disabled = true;
    status.textContent = "Đang kết nối tới MyCV Admin…";
    try {
      const response = await fetch(new URL("/admin/status", server.url), {
        credentials: "omit",
        redirect: "error",
        targetAddressSpace: server.space,
        signal: AbortSignal.timeout(timeout),
      });
      if (!response.ok || (await response.json()).service !== "mycv-admin") throw new Error();
      try {
        localStorage.setItem(storageKey, server.url.origin);
      } catch {
        // The current visit can continue if the browser disables storage.
      }
      location.replace(new URL("/admin", server.url));
    } catch {
      location.replace(profile);
    }
  }

  if (permissionState === "granted") {
    document.querySelector("main").hidden = false;
    await openAdmin(3000);
  } else if (permissionState === "denied" && !requestedServer) {
    location.replace(profile);
  } else {
    document.querySelector("main").hidden = false;
    connect.addEventListener("click", () => openAdmin(15000));
  }
}
