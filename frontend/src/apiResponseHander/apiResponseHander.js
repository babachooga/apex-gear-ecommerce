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
