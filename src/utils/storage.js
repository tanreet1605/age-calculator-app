export const saveUsers = (users) => {
  localStorage.setItem(
    "users",
    JSON.stringify(users)
  );
};


export const getUsers = () => {

  return JSON.parse(
    localStorage.getItem("users")
  ) || [];

};


export const saveCurrentUser = (user)=>{

  localStorage.setItem(
    "currentUser",
    JSON.stringify(user)
  );

};


export const getCurrentUser = ()=>{

  return JSON.parse(
    localStorage.getItem("currentUser")
  ) || null;

};


export const removeCurrentUser = ()=>{

  localStorage.removeItem("currentUser");

};