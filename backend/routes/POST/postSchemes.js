import yup from "yup"

export const PASSWORD_MIN = 5
export const PASSWORD_MAX = 20
export const LOGIN_MIN = 5
export const LOGIN_MAX = 20


export const loginPasswordScheme = yup.object({
  login: yup.string().required().trim().min(LOGIN_MIN).max(LOGIN_MAX),
  password: yup.string().required().trim().min(PASSWORD_MIN).max(PASSWORD_MAX),
});

export const numberScheme = yup.number().defined().integer().moreThan(0)