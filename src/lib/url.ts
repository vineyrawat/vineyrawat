// Prefix a site path with the deploy base ("/" locally and on the custom domain).
export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;
