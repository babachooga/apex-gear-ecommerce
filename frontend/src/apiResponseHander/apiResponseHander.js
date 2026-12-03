export const responseHandler = (onError, onSuccess) => async (promise) => {
  try {
    const response = await promise;
    const bodyJSON = await response.json();
    
    if (response.ok) {
      onSuccess(bodyJSON);
      return null;
    }
    onError(bodyJSON);
    return null;

  } catch (error) {
    console.error(error);
    console.log("server error");
  }
};
