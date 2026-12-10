export const responseHandler = (onError, onSuccess) => async (promise) => {
  try {
    const response = await promise;
    const bodyJSON = await response.json();
    if (response.ok) {
      return onSuccess(bodyJSON);
    }
    return onError(bodyJSON);
  } catch (error) {
    console.log(error);
    console.log("server error");
  }
};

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
