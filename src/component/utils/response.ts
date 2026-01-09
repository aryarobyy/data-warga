export const Success = (data: any) => {
  return Response.json({
    message: "Success",
    code: 200,
    data: data,
  })
}

export const Error = (error : any, code: number) => {
  return Response.json({
    message: "error",
    code: code,
    error: error.message || error,
  })
}