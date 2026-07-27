declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare module '*.css' {
  const content: void;
  export default content;
}