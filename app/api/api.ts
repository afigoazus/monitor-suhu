export const API_URL = process.env.API_URL;

export const API_ENDPOINTS = {
    GETALLUSERS: `${API_URL}/users`,

    GETALLMESIN: `${API_URL}/master-mesin`,
    GETMESINBYID: (id: string) => `${API_URL}/master-mesin/${id}`,
    ADDMESIN: `${API_URL}/master-mesin/create`,
    EDITMESIN: (id: string) => `${API_URL}/master-mesin/edit/${id}`,
    DELETEMESIN: (id: string) => `${API_URL}/master-mesin/delete/${id}`,

    GETALLMONITORSUHU: `${API_URL}/monitor-suhu`,
    GETMONITORSUHUBYID: (id: string) => `${API_URL}/monitor-suhu/${id}`,
    ADDMONITORSUHU: `${API_URL}/monitor-suhu`,
    EDITMONITORSUHU: (id: string) => `${API_URL}/monitor-suhu/${id}`,
    DELETEMONITORSUHU: (id: string) => `${API_URL}/monitor-suhu/${id}`
};
