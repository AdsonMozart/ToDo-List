import lib from "use-local-storage";

// A lib é CommonJS: dependendo do bundler, a função vem direto ou dentro de .default
const useLocalStorage =
    (lib as unknown as { default?: typeof lib }).default ?? lib;

export default useLocalStorage;
