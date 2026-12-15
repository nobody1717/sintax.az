importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js");

let runtimePromise;

async function getRuntime() {
  if (!runtimePromise) {
    runtimePromise = loadPyodide();
  }
  const runtime = await runtimePromise;
  runtime.setStdout({
    batched: (text) => self.postMessage({ type: "output", text }),
  });
  runtime.setStderr({
    batched: (text) => self.postMessage({ type: "stderr", text }),
  });
  return runtime;
}

self.addEventListener("message", async (event) => {
  try {
    self.postMessage({ type: "status", value: "loading" });
    const runtime = await getRuntime();
    self.postMessage({ type: "status", value: "running" });
    const result = await runtime.runPythonAsync(event.data.code);
    if (result !== undefined && result !== null) {
      self.postMessage({ type: "result", text: result.toString() });
      if (typeof result.destroy === "function") result.destroy();
    }
    self.postMessage({ type: "done" });
  } catch (error) {
    self.postMessage({ type: "error", text: error && error.message ? error.message : String(error) });
  }
});
