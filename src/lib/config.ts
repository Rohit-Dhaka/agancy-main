function required(name: string, value: string | undefined): string {
  if (!value) throw new Error(`${name} is missing. Check .env.local`);
  return value.replace(/\/+$/, "");
}

export const config = {
  apiUrl: required("NEXT_PUBLIC_API_URL", process.env.NEXT_PUBLIC_API_URL),
  blogUrl: required("NEXT_PUBLIC_BLOG_URL", process.env.NEXT_PUBLIC_BLOG_URL),
};