declare interface SheryApi {
  mouseFollower(options?: Record<string, unknown>): void;
  makeMagnet(selector: string, options?: Record<string, unknown>): void;
  imageEffect(selector: string, options?: Record<string, unknown>): void;
  hoverWithMediaCircle(
    selector: string,
    media: string | string[],
    options?: Record<string, unknown>
  ): void;
  textAnimate(selector: string, options?: Record<string, unknown>): void;
  [key: string]: unknown;
}

declare const Shery: SheryApi;
