// Temporary shim for React types until @types/react is installed
declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
  
  interface Element extends React.ReactElement<any, any> {}
}

declare namespace React {
  interface ReactElement<P = any, T = any> {
    type: T;
    props: P;
    key: string | null;
  }
  
  type ReactNode = ReactElement | string | number | boolean | null | undefined | (ReactElement | string | number | boolean | null | undefined)[];
  
  interface ComponentType<P = {}> {
    (props: P, context?: any): ReactElement | null;
  }
  
  interface FC<P = {}> extends ComponentType<P> {
    defaultProps?: Partial<P>;
    displayName?: string;
  }
  
  namespace React {
    interface CSSProperties {
      [key: string]: any;
    }
  }
  
  type CSSProperties = React.CSSProperties;
}

declare module 'react' {
  export = React;
  export as namespace React;
}

declare module 'react/jsx-runtime' {
  export function jsx(type: any, props: any, key?: any): React.ReactElement;
  export function jsxs(type: any, props: any, key?: any): React.ReactElement;
  export const Fragment: React.ComponentType;
}

