import yup from "yup";

export const productsSchema = yup.object({
  brand: yup.string().max(20),
  name: yup.string().max(20),
  category: yup.number().integer().moreThan(0),
  page: yup.number().integer().moreThan(0),
});
