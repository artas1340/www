import { addUserButton, listUsersButton, mainContainer, spinner } from './elements.js';
import { fetchUsers, addUser } from './network.js';
import { renderUsers, displayError, displaySuccess } from './renders.js';


// events binding
listUsersButton.on('click', async () => {
    mainContainer.empty();
    mainContainer.append(spinner);
    const usersResp = await fetchUsers();
    // spinner.detach();
    renderUsers(usersResp);
});

addUserButton.on('click', () => {
    const form = $(`
        <form>
            <div>
                <label>First name</label>
                <input name="firstName">
            </div>
            <div>
                <label>Last name</label>
                <input name="lastName">
            </div>
            <div>
                <label>Email</label>
                <input name="email">
            </div>
            <div>
                <button>Submit</button>
            </div>
        </form>
    `);
    form.on('submit', async (event) => {
        event.preventDefault();
        const formData = new FormData(form.get(0));
        const firstName = formData.get('firstName');
        const lastName = formData.get('lastName');
        const email = formData.get('email');
        const data = { firstName, lastName, email };
      mainContainer.empty();
        mainContainer.append(spinner);
        try {
        const resp = await addUser(data);
        spinner.remove();
        if (resp.status !== 201) {
            return displayError('User added eror');
        }
        return displaySuccess('User added successfully');

    }
        catch (error) {
            spinner.remove();
            return displayError('User added eror');

    }});
    mainContainer.empty();
    mainContainer.append(form);
});