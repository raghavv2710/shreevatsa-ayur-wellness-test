/// <reference types="react" />

declare namespace JSX {
  interface IntrinsicElements {
    'gmp-place-autocomplete': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        'country'?: string;
        'placeholder'?: string;
        'class'?: string;
        'value'?: string;
      },
      HTMLElement
    >;
  }
}
