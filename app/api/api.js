export const API_URL = process.env.API_URL;

export const API_ENDPOINTS = {
    LOGIN: `${API_URL}/auth/login`,
    LOGOUT: `${API_URL}/auth/logout`,
    REGISTER: `${API_URL}/auth/register`,

    GETALLUSERS: `${API_URL}/user`,
    GETUSERSBYID: (id) => `${API_ENDPOINTS}/user/${id}`,
    ADDUSERS: `${API_URL}/user/create`,
    EDITUSERS: (id) => `${API_URL}/user/edit/${id}`,
    DELETEUSERS: (id) => `${API_URL}/user/delete/${id}`,

    GETALLMESIN: `${API_URL}/master-mesin`,
    GETMESINBYID: (id) => `${API_URL}/master-mesin/${id}`,
    ADDMESIN: `${API_URL}/master-mesin/create`,
    EDITMESIN: (id) => `${API_URL}/master-mesin/edit/${id}`,
    DELETEMESIN: (id) => `${API_URL}/master-mesin/delete/${id}`,

    GETALLMONITORSUHU: `${API_URL}/monitor-suhu`,
    IMPORTEXCEL: `${API_URL}/monitor-suhu/import`,
    GETMONITORSUHUBYID: (id) => `${API_URL}/monitor-suhu/${id}`,
    ADDMONITORSUHU: `${API_URL}/monitor-suhu/create`,
    EDITMONITORSUHU: (id) => `${API_URL}/monitor-suhu/edit/${id}`,
    DELETEMONITORSUHU: (id) => `${API_URL}/monitor-suhu/delete/${id}`
};
