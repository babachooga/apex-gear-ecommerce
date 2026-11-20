import jsonwebtoken from "jsonwebtoken";

const createJWT = (userData) => {};
console.log(
  jsonwebtoken.verify("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiaGVsbG8iLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3OTUxNTQwNTJ9._C9c2KPn7GJuPmHCB6JzDq2O4JV7FanbB3zINEjfxP4", "DF34edfw1Sfr72hhd3d25", { algorithms: ['HS256'] }),
//   jsonwebtoken.decode("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiaGVsbG8iLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3OTUxNTQwNTJ9._C9c2KPn7GJuPmHCB6JzDq2O4JV7FanbB3zINEjfxP4")
);
