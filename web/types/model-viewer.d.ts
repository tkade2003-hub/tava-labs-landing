// Lets JSX use the <model-viewer> web component (Google model-viewer)
// without fighting TypeScript over its custom attributes.
declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        "model-viewer": any;
      }
    }
  }
}

export {};
