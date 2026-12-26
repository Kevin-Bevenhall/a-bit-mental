type Result<T, E = Error> = { data: T; error: null } | { data: null; error: E };

export const tryCatch = async <T, E = Error>(promise: Promise<T> | PromiseLike<T>): Promise<Result<T, E>> => {
  try {
    const data = await promise;
    return { data, error: null };
  } catch (error) {
    return { data: null, error: error as E };
  }
};
