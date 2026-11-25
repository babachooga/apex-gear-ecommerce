import yup from "yup"

export const loginPasswordSheme = yup.object({
  login: yup.string().trim().min(5).max(20).required(),
  password: yup.string().trim().min(10).max(72).required(),
});