import { useLoaderData } from "react-router";

export function useLoaderResult<
  TLoader extends (...args: never[]) => unknown,
>() {
  return useLoaderData() as Awaited<ReturnType<TLoader>>;
}
