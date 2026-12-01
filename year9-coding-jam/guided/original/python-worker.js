importScripts("python-runtime/skulpt.min.js", "python-runtime/skulpt-stdlib.js");
let resolveInput;
self.onmessage = async ({ data }) => {
  if (data.type === "answer") {
    if (resolveInput) resolveInput(data.value);
    resolveInput = null;
    return;
  }
  if (data.type !== "run") return;
  let length = 0;
  Sk.configure({
    __future__: Sk.python3,
    read(name) {
      if (!(name in Sk.builtinFiles.files)) throw new Error("Module unavailable: " + name);
      return Sk.builtinFiles.files[name];
    },
    output(text) {
      length += text.length;
      if (length > 20000) throw new Error("The output is full. Stop the loop and run again.");
      self.postMessage({ type: "output", text });
    },
    inputfunTakesPrompt: true,
    inputfun(prompt) {
      self.postMessage({ type: "prompt", text: String(prompt) });
      return new Promise(resolve => { resolveInput = resolve; });
    }
  });
  try {
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody("team_game", false, data.code, true));
    self.postMessage({ type: "finish" });
  } catch (error) {
    self.postMessage({ type: "error", text: String(error) });
  }
};
