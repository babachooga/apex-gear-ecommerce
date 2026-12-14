export const promiseHanlder = (onServer) => {
  return async (promise, { onSuccess, onError }) => {
    try {
      const response = await promise;
      const body = await response.json();

      if (response.ok) {
        return onSuccess(body);
      } else {
        return onError(body);
      }
    } catch (error) {
      console.error(error);
      return onServer();
    }
  };
};
