export function successResponse(data: any, message = 'OK') {
  return {
    success: true,
    message,
    data
  };
}

export function errorResponse(message: string, status = 400) {
  return {
    success: false,
    message,
    status
  };
}
