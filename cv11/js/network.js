
// fetch data
export const fetchUsers = async () => {
    const resp = await axios.get('https://dummyjson.com/users');
    return resp.data;
};
// add user
export const addUser = async (data) => {
const url = 'https://dummyjson.com/users/add';
const { firstName, lastName, email } = data;
const payload = {
    firstName,
    lastName,
    email,
};
const resp = await axios.post(url, payload,);
return resp;

};

addUser({ firstName: 'John', lastName: 'Doe', email: 'john.does@email.com'})