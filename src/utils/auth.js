//Funcion para guardar el token.
export function setToken(token) {
  //localStorage.setItem("token", token); //forma para guardar el token en el almacenamiento local del navegador, persiste incluso después de cerrar la pestaña o el navegador.

  //forma para guardar el token en el sesion del navegador, se borra al cerrar la pestaña.
  sessionStorage.setItem("token", token);
}

//Funcion para obtener el token de autenticacion almacenado en el almacenamiento local del navegador.

export function getToken() {
  return sessionStorage.getItem("token");
}

//Funcion para eliminar el token de autenticacion del almacenamiento local del navegador.
export function clearToken() {
  sessionStorage.removeItem("token");
}
