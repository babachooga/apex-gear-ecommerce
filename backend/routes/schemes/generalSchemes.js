import yup from "yup"

export const numberScheme = yup.number().defined().integer().moreThan(0)
export const quanityScheme = yup.number().defined().integer()
export const stringCategoryScheme = yup.string().defined().max(20)